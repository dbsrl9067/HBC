import React from 'react';
import { Member } from '../../types';
import { Mail, Pencil, Trash2, User, ChevronRight } from 'lucide-react';
import { getRoleLabel } from './memberUtils';

interface MemberCardProps {
  member: Member;
  isAdmin: boolean;
  onSelect: (member: Member) => void;
  onEdit: (member: Member) => void;
  onDelete: (id: string, name: string) => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  isAdmin,
  onSelect,
  onEdit,
  onDelete
}) => {
  return (
    <div 
      onClick={() => onSelect(member)}
      className="group relative p-6 rounded-2xl bg-white border border-zinc-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col cursor-pointer"
    >
      {isAdmin && (
        <div className="absolute top-4 right-4 z-30 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); onEdit(member); }}
            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer shadow-xs"
            title="정보 수정"
          >
            <Pencil size={15} />
          </button>
          <button 
            type="button"
            onClick={(e) => { 
              e.stopPropagation(); 
              if (window.confirm(`"${member.name}" 님을 구성원 목록에서 삭제하시겠습니까?`)) {
                onDelete(member.id, member.name); 
              }
            }}
            className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-200 cursor-pointer shadow-xs"
            title="삭제"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}
      
      {/* Top profile banner */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 flex-shrink-0 shadow-2xs flex items-center justify-center">
          {member.imageUrl ? (
            <img 
              src={member.imageUrl} 
              alt={member.name} 
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <User size={28} className="text-zinc-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-lg text-zinc-900 group-hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
            <span className="truncate">{member.name}</span>
            <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              학력·경력 ↗
            </span>
          </div>
          <p className="text-sm text-zinc-500 flex items-center gap-1.5 flex-wrap mt-0.5">
            <span className="font-medium text-zinc-600">{getRoleLabel(member.role)}</span>
            <span className="text-[10px] text-zinc-400">
              ({member.role})
            </span>
          </p>
        </div>
      </div>
      
      {/* Research Interests Tags */}
      <div className="space-y-3 flex-1">
        <div className="flex flex-wrap gap-1.5">
          {member.researchInterests?.slice(0, 3).map(interest => (
            <span key={interest} className="px-2 py-0.5 bg-zinc-50 text-zinc-600 border border-zinc-100 rounded text-xs">
              {interest}
            </span>
          ))}
        </div>
      </div>
      
      {/* Bottom row: email & view detail trigger */}
      <div className="pt-4 mt-auto border-t border-zinc-50 flex items-center justify-between">
        {member.email ? (
          <a 
            href={`mailto:${member.email}`} 
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-blue-600 transition-colors truncate max-w-[170px]"
          >
            <Mail size={13} /> 
            <span className="truncate">{member.email}</span>
          </a>
        ) : <span />}

        <button 
          type="button" 
          onClick={(e) => { e.stopPropagation(); onSelect(member); }}
          className="text-[11px] font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-0.5 ml-auto cursor-pointer"
        >
          <span>상세 정보</span>
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
};
