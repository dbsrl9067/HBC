import React, { useState } from 'react';
import { useLab } from '../context/LabContext';
import { Plus } from 'lucide-react';
import { Member } from '../types';
import { ProfessorSection } from '../components/members/ProfessorSection';
import { MemberCard } from '../components/members/MemberCard';
import { MemberDetailModal } from '../components/members/MemberDetailModal';
import { MemberFormModal } from '../components/members/MemberFormModal';

export const Members: React.FC = () => {
  const { members, isAdmin, addMember, updateMember, deleteMember } = useLab();
  
  // Modals & Active member state
  const [selectedStudent, setSelectedStudent] = useState<Member | null>(null);
  const [formModalState, setFormModalState] = useState<{
    isOpen: boolean;
    isEditing: boolean;
    isProfessor: boolean;
    member?: Member;
  }>({
    isOpen: false,
    isEditing: false,
    isProfessor: false
  });

  const professor = members.find(m => m.role === 'Principal Investigator');
  const phdStudents = members.filter(m => m.role === 'PhD Candidate' || m.role === 'PhD Student');
  const masterStudents = members.filter(m => m.role === 'Master Candidate' || m.role === 'Master Student');
  const undergraduateRAs = members.filter(m => m.role === 'Undergraduate Research Assistant');
  const alumni = members.filter(m => m.role === 'Alumni');

  // Modal handlers
  const handleOpenAddModal = () => {
    setFormModalState({
      isOpen: true,
      isEditing: false,
      isProfessor: false
    });
  };

  const handleOpenEditModal = (memberToEdit: Member) => {
    const isProf = memberToEdit.role === 'Principal Investigator';
    setFormModalState({
      isOpen: true,
      isEditing: true,
      isProfessor: isProf,
      member: memberToEdit
    });
  };

  const handleCloseFormModal = () => {
    setFormModalState({
      isOpen: false,
      isEditing: false,
      isProfessor: false
    });
  };

  const handleFormSubmit = (data: Partial<Member>) => {
    if (formModalState.isEditing && formModalState.member) {
      updateMember(formModalState.member.id, data);
    } else {
      addMember({
        id: Date.now().toString(),
        name: data.name || '',
        role: (data.role as any) || 'PhD Student',
        email: data.email || '',
        imageUrl: data.imageUrl || '',
        researchInterests: data.researchInterests || [],
        education: data.education || '',
        experience: data.experience || '',
        bio: data.bio || '',
      });
    }
    handleCloseFormModal();
  };

  const renderStudentGrid = (title: string, titleKo: string, students: Member[]) => {
    if (students.length === 0) return null;
    return (
      <section className="mb-16">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest whitespace-nowrap">
            {title} <span className="ml-2 text-zinc-300 font-medium normal-case text-[10px]">{titleKo}</span>
          </h2>
          <div className="h-px bg-zinc-100 w-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {students.map((student) => (
            <MemberCard
              key={student.id}
              member={student}
              isAdmin={isAdmin}
              onSelect={setSelectedStudent}
              onEdit={handleOpenEditModal}
              onDelete={deleteMember}
            />
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-500 pb-20">
      
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">PEOPLE</h1>
          <div className="space-y-1 text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            <p>Meet the team of researchers and students at HBC Lab.</p>
            <p className="text-sm sm:text-base text-zinc-500">
              저희 연구실의 교수님과 학생들을 소개합니다. 학생 이름을 클릭하시면 학력 및 경력 정보를 확인하실 수 있습니다.
            </p>
          </div>
        </div>
        {isAdmin && (
          <button 
            type="button"
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors cursor-pointer shadow-xs"
          >
            <Plus size={18} /> 구성원 추가
          </button>
        )}
      </div>

      {/* Professor (PI) Section */}
      {professor && (
        <ProfessorSection
          professor={professor}
          isAdmin={isAdmin}
          onEdit={handleOpenEditModal}
        />
      )}

      {/* Students Grids */}
      {renderStudentGrid('PhD Students', '박사 과정', phdStudents)}
      {renderStudentGrid('Master Students', '석사 과정', masterStudents)}
      {renderStudentGrid('Undergraduate Research Assistants', '학부 연구생', undergraduateRAs)}
      {renderStudentGrid('Alumni', '졸업생', alumni)}

      {/* Student Detail Modal */}
      <MemberDetailModal
        member={selectedStudent}
        isAdmin={isAdmin}
        onClose={() => setSelectedStudent(null)}
        onEdit={(m) => {
          setSelectedStudent(null);
          handleOpenEditModal(m);
        }}
      />

      {/* Member Add/Edit Form Modal */}
      <MemberFormModal
        isOpen={formModalState.isOpen}
        isEditing={formModalState.isEditing}
        isProfessor={formModalState.isProfessor}
        initialData={formModalState.member}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
      />

    </div>
  );
};