import React from 'react';
import { Publication } from '../../types';
import { Pencil, Trash2, ExternalLink } from 'lucide-react';

interface PublicationItemProps {
  publication: Publication;
  isAdmin: boolean;
  onEdit: (pub: Publication) => void;
  onDelete: (id: string, title: string) => void;
  onSelectTag: (tag: string) => void;
}

export const PublicationItem: React.FC<PublicationItemProps> = ({
  publication,
  isAdmin,
  onEdit,
  onDelete,
  onSelectTag
}) => {
  return (
    <div className="group relative p-6 rounded-2xl bg-white border border-zinc-100 hover:border-blue-200 hover:shadow-md transition-all duration-200">
      {isAdmin && (
        <div className="absolute top-4 right-4 z-30 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button 
            type="button"
            onClick={() => onEdit(publication)}
            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer shadow-2xs"
            title="수정"
          >
            <Pencil size={15} />
          </button>
          <button 
            type="button"
            onClick={() => { 
              if (window.confirm(`"${publication.title}" 실적을 삭제하시겠습니까?`)) {
                onDelete(publication.id, publication.title); 
              }
            }}
            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 cursor-pointer shadow-2xs"
            title="삭제"
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="space-y-2 pr-12 md:pr-16">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
              {publication.venue} ({publication.year})
            </span>
            {publication.tags?.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(tag)}
                className="text-xs text-zinc-600 bg-zinc-100 hover:bg-zinc-200 px-2 py-0.5 rounded cursor-pointer transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>
          
          {publication.doi ? (
            <a 
              href={publication.doi} 
              target="_blank" 
              rel="noreferrer" 
              className="block group-hover:text-blue-600 transition-colors"
            >
              <h3 className="text-xl font-bold text-zinc-900 leading-tight group-hover:text-blue-600 transition-colors">
                {publication.title}
              </h3>
            </a>
          ) : (
            <h3 className="text-xl font-bold text-zinc-900 leading-tight">
              {publication.title}
            </h3>
          )}
          
          <p className="text-zinc-600 text-sm">
            {publication.authors.map((author, i) => {
              const isPI = author.includes("S. You") || author.includes("유성은") || author.includes("Sungeun You");
              return (
                <span key={i} className={isPI ? "font-bold text-zinc-950 underline decoration-blue-500/80 underline-offset-2" : ""}>
                  {author}{i < publication.authors.length - 1 ? ", " : ""}
                </span>
              );
            })}
          </p>
        </div>

        <div className="flex items-start pt-2 flex-shrink-0">
          {publication.doi && (
            <a 
              href={publication.doi} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-50 text-zinc-600 text-sm font-medium hover:bg-blue-600 hover:text-white transition-colors"
            >
              <ExternalLink size={16} />
              <span>DOI</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
