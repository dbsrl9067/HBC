import React from 'react';
import { Member } from '../../types';
import { Mail, Pencil, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { formatList } from './memberUtils';

const DEFAULT_PI_BIO = `충북대학교 심리학과 교수
미국 The University of Texas at Austin 심리학 박사 (Ph.D.)
한국임상심리학회 임상심리전문가
보건복지부 정신건강임상심리사 1급
주요 연구분야: 위기행동 및 자살 예방, 외상 후 스트레스 장애(PTSD) 및 회복탄력성, 위기개입 심리치료`;

interface ProfessorSectionProps {
  professor: Member;
  isAdmin: boolean;
  onEdit: (professor: Member) => void;
}

export const ProfessorSection: React.FC<ProfessorSectionProps> = ({
  professor,
  isAdmin,
  onEdit
}) => {
  const eduList = formatList(professor.education);
  const expList = formatList(professor.experience);

  return (
    <section className="relative group mb-20">
      {isAdmin && (
        <div className="absolute top-0 right-0 z-30 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button 
            type="button"
            onClick={() => onEdit(professor)}
            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer shadow-xs"
            title="정보 수정"
          >
            <Pencil size={16} />
          </button>
        </div>
      )}

      <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-8 border-b border-zinc-100 pb-2">
        Principal Investigator <span className="ml-2 text-zinc-300 font-medium normal-case text-[10px]">지도 교수</span>
      </h2>

      <div className="flex flex-col sm:flex-row gap-8 items-start">
        <div className="w-48 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border border-zinc-200 bg-zinc-100 flex-shrink-0">
          <img 
            src={professor.imageUrl} 
            alt={professor.name} 
            className="w-full h-full object-cover object-top transition-all duration-300"
          />
        </div>
        <div className="space-y-4 flex-1 w-full">
          <div>
            <h3 className="text-3xl font-bold text-zinc-900">{professor.name}</h3>
            <p className="text-lg text-zinc-600 font-medium mt-1">
              {professor.role} <span className="text-zinc-400 text-sm ml-2">지도 교수</span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {professor.researchInterests?.map(interest => (
              <span key={interest} className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-sm font-medium">
                {interest}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-1">
            {professor.email && (
              <a href={`mailto:${professor.email}`} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-blue-600 transition-colors">
                <Mail size={16} />
                <span>{professor.email}</span>
              </a>
            )}
          </div>

          {/* Structured Education & Experience & Bio */}
          <div className="pt-6 border-t border-zinc-100 space-y-6">
            
            {/* Education Section */}
            {eduList.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                      <GraduationCap size={16} />
                    </div>
                    <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                      Education <span className="normal-case text-zinc-400 font-normal text-xs ml-1">학력</span>
                    </h4>
                  </div>
                </div>
                <ul className="space-y-2 pl-1">
                  {eduList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Experience & Activities Section */}
            {expList.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                      <Briefcase size={16} />
                    </div>
                    <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                      Experience & Activities <span className="normal-case text-zinc-400 font-normal text-xs ml-1">주요 경력 및 학회 활동</span>
                    </h4>
                  </div>
                </div>
                <ul className="space-y-2 pl-1">
                  {expList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Biography & Research Intro */}
            {professor.bio ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
                      <Sparkles size={16} />
                    </div>
                    <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                      Research & Introduction <span className="normal-case text-zinc-400 font-normal text-xs ml-1">연구실 소개 및 비전</span>
                    </h4>
                  </div>
                </div>
                <div className="p-4 bg-zinc-50/90 rounded-2xl border border-zinc-100 text-sm text-zinc-700 whitespace-pre-line leading-relaxed font-sans shadow-2xs">
                  {professor.bio}
                </div>
              </div>
            ) : (!eduList.length && !expList.length && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={18} className="text-zinc-500" />
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                      Biography & Experience <span className="text-[11px] font-normal text-zinc-400 normal-case ml-1">약력</span>
                    </h4>
                  </div>
                </div>
                <div className="p-5 bg-zinc-50/80 rounded-xl border border-zinc-100 text-sm text-zinc-700 whitespace-pre-line leading-relaxed font-sans shadow-xs">
                  {DEFAULT_PI_BIO}
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};
