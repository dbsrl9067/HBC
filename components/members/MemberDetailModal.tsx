import React from 'react';
import { Member } from '../../types';
import { Mail, X, Pencil, GraduationCap, Briefcase, Sparkles, User } from 'lucide-react';
import { LAB_NAME } from '../../constants';
import { formatList, getRoleLabel } from './memberUtils';

interface MemberDetailModalProps {
  member: Member | null;
  isAdmin: boolean;
  onClose: () => void;
  onEdit: (member: Member) => void;
}

export const MemberDetailModal: React.FC<MemberDetailModalProps> = ({
  member,
  isAdmin,
  onClose,
  onEdit
}) => {
  if (!member) return null;

  const eduList = formatList(member.education);
  const expList = formatList(member.experience);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-zinc-100 animate-in zoom-in-95 duration-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-zinc-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-semibold uppercase tracking-wider">
            <User size={15} className="text-blue-600" />
            <span>Member Profile</span>
            <span className="text-zinc-300">•</span>
            <span className="text-zinc-700 normal-case font-medium">{getRoleLabel(member.role)}</span>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Profile Card Top */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-xs flex-shrink-0">
              {member.imageUrl ? (
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-100 text-zinc-400">
                  <User size={36} />
                </div>
              )}
            </div>
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h3 className="text-2xl font-bold text-zinc-900">{member.name}</h3>
                  <span className="inline-block px-2.5 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full self-center sm:self-auto">
                    {getRoleLabel(member.role)}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {LAB_NAME} • {member.role}
                </p>
              </div>

              {member.researchInterests && member.researchInterests.length > 0 && (
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                  {member.researchInterests.map(interest => (
                    <span key={interest} className="px-2.5 py-1 bg-white text-zinc-700 border border-zinc-200 rounded-lg text-xs font-medium shadow-2xs">
                      {interest}
                    </span>
                  ))}
                </div>
              )}

              {member.email && (
                <div className="pt-1">
                  <a 
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors bg-white px-3 py-1.5 rounded-lg border border-zinc-200"
                  >
                    <Mail size={14} />
                    <span>{member.email}</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Education Section */}
          {eduList.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
                <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                  <GraduationCap size={18} />
                </div>
                <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">
                  Education <span className="normal-case text-zinc-400 font-normal text-xs ml-1">학력</span>
                </h4>
              </div>
              <ul className="space-y-2.5 pl-2">
                {eduList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Experience Section */}
          {expList.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Briefcase size={18} />
                </div>
                <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">
                  Experience & Activities <span className="normal-case text-zinc-400 font-normal text-xs ml-1">경력 및 주요 활동</span>
                </h4>
              </div>
              <ul className="space-y-2.5 pl-2">
                {expList.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Biography Section */}
          {member.bio && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
                <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
                  <Sparkles size={18} />
                </div>
                <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">
                  Biography & Intro <span className="normal-case text-zinc-400 font-normal text-xs ml-1">소개 및 연구 관심</span>
                </h4>
              </div>
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 text-sm text-zinc-700 leading-relaxed font-sans whitespace-pre-line">
                {member.bio}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-md px-6 py-4 border-t border-zinc-100 flex items-center justify-between gap-3">
          {isAdmin ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(member);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              <Pencil size={14} />
              <span>정보 수정하기</span>
            </button>
          ) : (
            <span className="text-xs text-zinc-400">
              {LAB_NAME} Research Team
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-zinc-900 text-white hover:bg-zinc-800 rounded-xl text-xs font-medium transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
