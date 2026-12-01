import React, { useState } from 'react';
import { useLab } from '../context/LabContext';
import { Plus, Search, ChevronDown, X } from 'lucide-react';
import { Publication } from '../types';
import { PublicationItem } from '../components/publications/PublicationItem';
import { PublicationFormModal } from '../components/publications/PublicationFormModal';

export const Publications: React.FC = () => {
  const { publications, isAdmin, addPublication, updatePublication, deletePublication } = useLab();
  
  // Filter States
  const [filterYear, setFilterYear] = useState<number | 'All'>('All');
  const [filterTag, setFilterTag] = useState<string | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    isEditing: boolean;
    pub?: Publication;
  }>({
    isOpen: false,
    isEditing: false
  });

  const years = Array.from(new Set(publications.map(p => p.year))).sort((a, b) => b - a);
  const allExistingTags = Array.from(
    new Set(publications.flatMap(p => p.tags || []).map(t => t.trim()).filter(Boolean))
  );

  const filteredPublications = publications
    .filter(p => {
      const matchYear = filterYear === 'All' || p.year === filterYear;
      const matchTag = filterTag === 'All' || (p.tags && p.tags.includes(filterTag));
      const q = searchQuery.trim().toLowerCase();
      const matchSearch = !q || (
        p.title.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q) ||
        p.authors.some(a => a.toLowerCase().includes(q)) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
      return matchYear && matchTag && matchSearch;
    })
    .sort((a, b) => b.year - a.year);

  const handleOpenAddModal = () => {
    setModalState({ isOpen: true, isEditing: false });
  };

  const handleOpenEditModal = (pub: Publication) => {
    setModalState({ isOpen: true, isEditing: true, pub });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, isEditing: false });
  };

  const handleSubmit = (data: Omit<Publication, 'id'>) => {
    if (modalState.isEditing && modalState.pub) {
      updatePublication(modalState.pub.id, data);
    } else {
      addPublication({
        id: Date.now().toString(),
        ...data
      });
    }
    handleCloseModal();
  };

  const handleDelete = (id: string, _title: string) => {
    deletePublication(id);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-100 pb-8">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">PUBLICATIONS</h1>
          <div className="space-y-1 text-base sm:text-lg text-zinc-600 leading-relaxed">
            <p>Selected papers from top-tier conferences and journals.</p>
            <p className="text-sm sm:text-base text-zinc-500">주요 학술지 및 컨퍼런스 발표 논문 목록입니다.</p>
          </div>
        </div>
        
        {isAdmin && (
          <div className="flex items-center gap-3 flex-wrap">
            <button 
              type="button" 
              onClick={handleOpenAddModal} 
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <Plus size={16} /> 실적 추가
            </button>
          </div>
        )}
      </div>

      {/* In-Lab Search & Filters Bar */}
      <div className="bg-zinc-50 p-4 sm:p-5 rounded-2xl border border-zinc-200/80 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
            <input 
              type="text" 
              placeholder="논문 제목, 저자, 학술지, 키워드 검색..."
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                type="button" 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Year Filter */}
          <div className="relative sm:w-44">
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value === 'All' ? 'All' : Number(e.target.value))}
              className="w-full appearance-none bg-white border border-zinc-200 text-zinc-800 text-xs sm:text-sm font-medium px-3.5 py-2.5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer hover:bg-zinc-50 transition-colors"
            >
              <option value="All">전체 연도 (All Years)</option>
              {years.map(year => (
                <option key={year} value={year}>{year}년</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          </div>

          {/* Tag Filter */}
          <div className="relative sm:w-48">
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="w-full appearance-none bg-white border border-zinc-200 text-zinc-800 text-xs sm:text-sm font-medium px-3.5 py-2.5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 cursor-pointer hover:bg-zinc-50 transition-colors"
            >
              <option value="All">전체 주제 태그</option>
              {allExistingTags.map(tag => (
                <option key={tag} value={tag}>#{tag}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* Results summary count */}
        <div className="flex items-center justify-between text-xs text-zinc-500 px-1 pt-1">
          <span>총 <strong>{filteredPublications.length}</strong>편의 연구 실적</span>
          {(filterYear !== 'All' || filterTag !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setFilterYear('All');
                setFilterTag('All');
                setSearchQuery('');
              }}
              className="text-blue-600 hover:underline cursor-pointer"
            >
              필터 초기화
            </button>
          )}
        </div>
      </div>

      {/* Publications List */}
      <div className="space-y-4">
        {filteredPublications.map((pub) => (
          <PublicationItem
            key={pub.id}
            publication={pub}
            isAdmin={isAdmin}
            onEdit={handleOpenEditModal}
            onDelete={handleDelete}
            onSelectTag={(t) => setFilterTag(t)}
          />
        ))}
        
        {filteredPublications.length === 0 && (
          <div className="text-center py-20 text-zinc-400 bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
            조건에 일치하는 연구 실적이 없습니다.
          </div>
        )}
      </div>

      {/* Publication Form Modal */}
      <PublicationFormModal
        isOpen={modalState.isOpen}
        isEditing={modalState.isEditing}
        initialData={modalState.pub}
        allExistingTags={allExistingTags}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
};