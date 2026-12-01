import React, { useState, useEffect } from 'react';
import { Publication } from '../../types';
import { X, Save, Tag } from 'lucide-react';

interface PublicationFormModalProps {
  isOpen: boolean;
  isEditing: boolean;
  initialData?: Publication;
  allExistingTags: string[];
  onClose: () => void;
  onSubmit: (data: Omit<Publication, 'id'>) => void;
}

export const PublicationFormModal: React.FC<PublicationFormModalProps> = ({
  isOpen,
  isEditing,
  initialData,
  allExistingTags,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    title: '',
    venue: '',
    year: new Date().getFullYear(),
    authorsStr: '',
    doi: '',
    tags: [] as string[]
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        venue: initialData.venue || '',
        year: initialData.year || new Date().getFullYear(),
        authorsStr: initialData.authors ? initialData.authors.join(', ') : '',
        doi: initialData.doi || '',
        tags: initialData.tags || []
      });
    } else {
      setFormData({
        title: '',
        venue: '',
        year: new Date().getFullYear(),
        authorsStr: '',
        doi: '',
        tags: []
      });
    }
    setTagInput('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const parseTagsFromString = (input: string): string[] => {
    return input.split(',').map(t => t.trim()).filter(Boolean);
  };

  const handleAddTag = (rawTag?: string) => {
    const source = rawTag !== undefined ? rawTag : tagInput;
    const parsed = parseTagsFromString(source);
    if (parsed.length === 0) return;

    setFormData(prev => ({
      ...prev,
      tags: Array.from(new Set([...prev.tags, ...parsed]))
    }));
    if (rawTag === undefined) {
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tagToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pendingTags = parseTagsFromString(tagInput);
    const finalTags = Array.from(new Set([...formData.tags, ...pendingTags]));
    const authors = formData.authorsStr.split(',').map(s => s.trim()).filter(Boolean);

    if (!formData.title.trim()) {
      alert('논문 제목을 입력해 주세요.');
      return;
    }

    onSubmit({
      title: formData.title.trim(),
      venue: formData.venue.trim(),
      year: Number(formData.year),
      authors: authors.length > 0 ? authors : ['저자 미상'],
      doi: formData.doi.trim(),
      link: '#',
      tags: finalTags
    });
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
            {isEditing ? '연구 실적 수정' : '새 연구 실적 추가'}
          </h3>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
          <div>
            <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">논문 제목 *</label>
            <input 
              required 
              placeholder="논문 제목을 입력하세요" 
              className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={formData.title} 
              onChange={e => setFormData({ ...formData, title: e.target.value })} 
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">게재지 / 학술지 *</label>
              <input 
                required 
                placeholder="예: Korean Journal of Clinical Psychology" 
                className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                value={formData.venue} 
                onChange={e => setFormData({ ...formData, venue: e.target.value })} 
              />
            </div>
            <div>
              <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">발표 연도 *</label>
              <input 
                required 
                type="number" 
                placeholder="2026" 
                className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
                value={formData.year} 
                onChange={e => setFormData({ ...formData, year: Number(e.target.value) })} 
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">저자 (Authors) *</label>
            <input 
              required 
              placeholder="저자들을 쉼표(,)로 구분하여 입력 (예: 유성은, 김철수, 이영희)" 
              className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={formData.authorsStr} 
              onChange={e => setFormData({ ...formData, authorsStr: e.target.value })} 
            />
            <p className="text-[11px] text-zinc-400 mt-1">유성은 교수님 이름은 웹사이트에서 자동으로 강조(굵은 글씨/밑줄) 표시됩니다.</p>
          </div>

          <div>
            <label className="text-xs font-bold text-zinc-600 uppercase mb-1 block">DOI 또는 논문 링크</label>
            <input 
              placeholder="예: https://doi.org/10.15842/kjcp..." 
              className="w-full p-2.5 border border-zinc-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-100" 
              value={formData.doi} 
              onChange={e => setFormData({ ...formData, doi: e.target.value })} 
            />
          </div>

          {/* Tags Input Section */}
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <label className="text-xs font-bold text-zinc-700 flex items-center gap-1.5">
                <Tag size={14} className="text-blue-600" />
                <span>연구 키워드 / 태그 (선택)</span>
              </label>
              <span className="text-[11px] text-zinc-400">
                Enter 또는 쉼표(,)로 구분
              </span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="태그 입력 (예: Trauma, PTSD, Suicide Prevention)"
                className="flex-1 p-2.5 border border-zinc-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <button
                type="button"
                onClick={() => handleAddTag()}
                className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-xs font-semibold hover:bg-zinc-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                + 추가
              </button>
            </div>

            {/* Added Tags */}
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-medium"
                  >
                    <span>#{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-blue-400 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Quick-select existing tags */}
            {allExistingTags.length > 0 && (
              <div className="pt-2 border-t border-zinc-200/60 space-y-1.5">
                <p className="text-[11px] text-zinc-400 font-medium">기존 태그 빠른 추가:</p>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {allExistingTags.map(tag => {
                    const isSelected = formData.tags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            handleRemoveTag(tag);
                          } else {
                            handleAddTag(tag);
                          }
                        }}
                        className={`text-[11px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 font-medium'
                            : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                        }`}
                      >
                        {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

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
