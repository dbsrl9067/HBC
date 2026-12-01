import React, { useState, useEffect } from 'react';
import { Member } from '../../types';
import { X, Upload, PlusCircle, Save, GraduationCap, Briefcase } from 'lucide-react';
import { uploadImageFile } from '../../utils/imageUtils';

interface MemberFormModalProps {
  isOpen: boolean;
  isEditing: boolean;
  isProfessor?: boolean;
  initialData?: Partial<Member>;
  onClose: () => void;
  onSubmit: (data: Partial<Member>) => void;
}

export const MemberFormModal: React.FC<MemberFormModalProps> = ({
  isOpen,
  isEditing,
  isProfessor = false,
  initialData,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState<Partial<Member>>({
    name: '',
    role: 'PhD Student',
    email: '',
    imageUrl: '',
    researchInterests: [],
    education: '',
    experience: '',
    bio: ''
  });
  const [interestInput, setInterestInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        researchInterests: initialData.researchInterests || [],
        education: typeof initialData.education === 'string' 
          ? initialData.education 
          : Array.isArray(initialData.education) ? initialData.education.join('\n') : '',
        experience: typeof initialData.experience === 'string'
          ? initialData.experience
          : Array.isArray(initialData.experience) ? initialData.experience.join('\n') : '',
        bio: initialData.bio || ''
      });
    } else {
      setFormData({
        name: '',
        role: 'PhD Student',
        email: '',
        imageUrl: '',
        researchInterests: [],
        education: '',
        experience: '',
        bio: ''
      });
    }
    setInterestInput('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        setIsUploading(true);
        const uploadedUrl = await uploadImageFile(file, 'members');
        setFormData(prev => ({ ...prev, imageUrl: uploadedUrl }));
      } catch (err: any) {
        alert('사진 업로드 실패: ' + (err?.message || ''));
      } finally {
        setIsUploading(false);
      }
    }
  };

  const addInterest = () => {
    if (interestInput.trim()) {
      setFormData(prev => ({
        ...prev,
        researchInterests: Array.from(new Set([...(prev.researchInterests || []), interestInput.trim()]))
      }));
      setInterestInput('');
    }
  };

  const removeInterest = (index: number) => {
    setFormData(prev => ({
      ...prev,
      researchInterests: prev.researchInterests?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      alert('이름을 입력해 주세요.');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-zinc-100 animate-in zoom-in-95 duration-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-zinc-100 flex items-center justify-between z-10">
          <h3 className="font-bold text-lg text-zinc-900">
            {isEditing ? (isProfessor ? '지도교수 프로필 수정' : '구성원 정보 수정') : '새 구성원 추가'}
          </h3>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">이름 *</label>
              <input 
                required 
                placeholder="이름 (예: 홍길동)" 
                className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                value={formData.name || ''} 
                onChange={e => setFormData({ ...formData, name: e.target.value })} 
              />
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">직책 / 과정 *</label>
              <select 
                disabled={isProfessor}
                className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-zinc-100" 
                value={formData.role} 
                onChange={e => setFormData({ ...formData, role: e.target.value as any })}
              >
                <option value="Principal Investigator">지도 교수</option>
                <option value="PhD Candidate">박사 수료</option>
                <option value="PhD Student">박사 과정</option>
                <option value="Master Candidate">석사 수료</option>
                <option value="Master Student">석사 과정</option>
                <option value="Undergraduate Research Assistant">학부 연구생</option>
                <option value="Alumni">졸업생</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">이메일 (Email)</label>
              <input 
                type="email"
                placeholder="email@chungbuk.ac.kr" 
                className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                value={formData.email || ''} 
                onChange={e => setFormData({ ...formData, email: e.target.value })} 
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">프로필 사진 (Image)</label>
              <div className="flex gap-2">
                <input 
                  placeholder="이미지 URL (https://...)" 
                  className="flex-1 p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                  value={formData.imageUrl || ''} 
                  onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} 
                />
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-100 border border-zinc-200 rounded-xl text-xs font-medium hover:bg-zinc-200 transition-colors flex-shrink-0">
                  <Upload size={15} />
                  <span>{isUploading ? '업로드 중...' : '파일 선택'}</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
              </div>
              {formData.imageUrl && (
                <div className="flex items-center gap-3 pt-1">
                  <img 
                    src={formData.imageUrl} 
                    alt="미리보기" 
                    className="w-14 h-16 object-cover object-top rounded-xl border border-zinc-200 shadow-2xs" 
                  />
                  <div className="text-xs text-zinc-500">
                    <p className="font-semibold text-zinc-700">사진 미리보기</p>
                    <p className="text-[11px] text-zinc-400">정상적으로 등록되었습니다</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Research Interests */}
          <div>
            <label className="text-xs font-bold text-zinc-600 uppercase mb-1.5 block">연구 관심분야 (Research Interests)</label>
            <div className="flex gap-2 mb-2">
              <input 
                placeholder="관심분야 입력 (Enter 키 또는 Add 버튼)" 
                className="flex-1 p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                value={interestInput}
                onChange={e => setInterestInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addInterest(); }}}
              />
              <button 
                type="button" 
                onClick={addInterest} 
                className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-semibold hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle size={15} /> Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.researchInterests?.map((interest, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700">
                  <span>{interest}</span>
                  <button type="button" onClick={() => removeInterest(idx)} className="text-zinc-400 hover:text-red-500">
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <label className="text-xs font-bold text-zinc-600 uppercase flex items-center gap-1">
                <GraduationCap size={14} className="text-zinc-400" />
                학력 (Education)
              </label>
              <span className="text-[11px] text-zinc-400">* 줄바꿈(Enter)으로 항목 구분</span>
            </div>
            <textarea 
              rows={3}
              placeholder="예: 충북대학교 대학원 심리학과 박사과정 (2022 - 현재)&#10;충북대학교 심리학과 학사 (2016 - 2020)"
              className="w-full p-2.5 border border-zinc-200 rounded-xl text-xs leading-relaxed font-sans bg-white focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={typeof formData.education === 'string' ? formData.education : ''}
              onChange={e => setFormData({ ...formData, education: e.target.value })}
            />
          </div>

          {/* Experience */}
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <label className="text-xs font-bold text-zinc-600 uppercase flex items-center gap-1">
                <Briefcase size={14} className="text-zinc-400" />
                경력 및 주요 활동 (Experience & Activities)
              </label>
              <span className="text-[11px] text-zinc-400">* 줄바꿈(Enter)으로 항목 구분</span>
            </div>
            <textarea 
              rows={3}
              placeholder="예: 충북대학교 학생생활상담센터 인턴상담원 (2022 - 2023)&#10;한국임상심리학회 준회원"
              className="w-full p-2.5 border border-zinc-200 rounded-xl text-xs leading-relaxed font-sans bg-white focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={typeof formData.experience === 'string' ? formData.experience : ''}
              onChange={e => setFormData({ ...formData, experience: e.target.value })}
            />
          </div>

          {/* Bio */}
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <label className="text-xs font-bold text-zinc-600 uppercase">
                소개 및 기타 약력 (Biography & Notes)
              </label>
              <span className="text-[11px] text-zinc-400">* 줄바꿈 지원</span>
            </div>
            <textarea 
              rows={isProfessor ? 5 : 3}
              placeholder="연구 철학이나 소개글을 입력하세요"
              className="w-full p-2.5 border border-zinc-200 rounded-xl text-xs leading-relaxed font-sans bg-white focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={formData.bio || ''}
              onChange={e => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-3 border-t border-zinc-100">
            <button 
              type="submit" 
              className="flex-1 bg-zinc-900 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
            >
              <Save size={16} />
              <span>{isEditing ? '변경사항 저장' : '등록하기'}</span>
            </button>
            <button 
              type="button" 
              onClick={onClose} 
              className="px-5 py-2.5 bg-white border border-zinc-200 text-zinc-700 rounded-xl text-sm font-medium hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
