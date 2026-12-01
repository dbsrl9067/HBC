import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLab } from '../context/LabContext';
import { ArrowRight, ExternalLink, Plus, Trash2, Pencil, Save, X, Upload } from 'lucide-react';
import { ResearchArea } from '../types';
import { uploadImageFile } from '../utils/imageUtils';

export const Research: React.FC = () => {
  const { researchAreas, isAdmin, addResearchArea, updateResearchArea, deleteResearchArea } = useLab();
  const [isAdding, setIsAdding] = useState(false);
  const [newArea, setNewArea] = useState({ title: '', description: '', link: '', imageUrl: '' });

  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ResearchArea>>({});

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const uploadedUrl = await uploadImageFile(file, 'research');
        if (isEdit) {
          setEditForm(prev => ({ ...prev, imageUrl: uploadedUrl }));
        } else {
          setNewArea(prev => ({ ...prev, imageUrl: uploadedUrl }));
        }
      } catch (err: any) {
        alert('이미지 업로드 실패: ' + (err?.message || ''));
      }
    }
  };

  const generateSlug = (title: string) => {
    const clean = title.trim().toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-+|-+$/g, '');
    return clean ? `${clean}-${Date.now().toString().slice(-4)}` : `project-${Date.now().toString().slice(-4)}`;
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addResearchArea({
      id: generateSlug(newArea.title),
      title: newArea.title,
      description: newArea.description,
      imageUrl: newArea.imageUrl || '',
      link: newArea.link || '#'
    });
    setNewArea({ title: '', description: '', link: '', imageUrl: '' });
    setIsAdding(false);
  };

  const startEditing = (area: ResearchArea) => {
    setEditingId(area.id);
    setEditForm({ ...area });
  };

  const saveEditing = () => {
    if (editingId && editForm.title) {
      updateResearchArea(editingId, editForm);
      setEditingId(null);
    }
  };

  const handleDelete = (area: ResearchArea) => {
    if (window.confirm(`"${area.title}" 연구 분야를 삭제하시겠습니까?`)) {
      deleteResearchArea(area.id);
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-end border-b border-zinc-100 pb-8">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">RESEARCH</h1>
          <div className="space-y-1 text-base sm:text-lg text-zinc-600 leading-relaxed">
            <p>Our work spans multiple disciplines, aiming to investigate human behavior in crisis and develop psychological interventions.</p>
            <p className="text-sm sm:text-base text-zinc-500">저희 연구실은 위기 상황에서의 인간 행동을 연구하고 심리적 개입 방안을 개발하기 위해 다양한 학제간 연구를 수행합니다.</p>
          </div>
        </div>
        {isAdmin && !isAdding && (
          <button type="button" onClick={() => setIsAdding(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer flex-shrink-0">
            <Plus size={18} /> 분야 추가
          </button>
        )}
      </div>

      {isAdding && (
         <form onSubmit={handleAdd} className="p-6 bg-zinc-50 border rounded-2xl space-y-4">
            <input required placeholder="분야 제목" className="w-full p-3 border rounded-xl" value={newArea.title} onChange={e => setNewArea({...newArea, title: e.target.value})} />
            <textarea required placeholder="설명" className="w-full p-3 border rounded-xl" value={newArea.description} onChange={e => setNewArea({...newArea, description: e.target.value})} />
            
            <div className="grid md:grid-cols-2 gap-4">
               <div className="flex gap-2">
                 <input placeholder="이미지 URL (https://...)" className="flex-1 p-3 border rounded-xl" value={newArea.imageUrl || ''} onChange={e => setNewArea({...newArea, imageUrl: e.target.value})} />
                 <label className="flex items-center justify-center px-4 bg-zinc-100 border border-zinc-200 rounded-xl cursor-pointer hover:bg-zinc-200">
                    <Upload size={20} className="text-zinc-500" />
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, false)} />
                 </label>
               </div>
               <input placeholder="프로젝트 링크 (선택 사항)" className="w-full p-3 border rounded-xl" value={newArea.link} onChange={e => setNewArea({...newArea, link: e.target.value})} />
            </div>

            <div className="flex gap-3">
              <button type="submit" className="bg-zinc-900 text-white px-4 py-2 rounded-lg">저장</button>
              <button type="button" onClick={() => setIsAdding(false)} className="bg-white border px-4 py-2 rounded-lg">취소</button>
            </div>
         </form>
      )}

      <div className="space-y-20">
        {researchAreas.map((area, index) => (
          <div key={area.id} className="relative group">
            {editingId === area.id ? (
              // EDIT MODE
              <div className="p-6 bg-zinc-50 border-2 border-blue-500 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                   <h4 className="font-bold text-blue-600">Editing Research Area</h4>
                   <button type="button" onClick={() => setEditingId(null)} className="text-zinc-400 hover:text-zinc-600"><X size={20}/></button>
                </div>
                <input className="w-full p-3 border rounded-xl" placeholder="Title" value={editForm.title || ''} onChange={e => setEditForm({...editForm, title: e.target.value})} />
                <textarea className="w-full p-3 border rounded-xl h-32" placeholder="Description" value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} />
                
                <div className="space-y-2">
                   <div className="flex gap-2">
                     <input className="flex-1 p-3 border rounded-xl" placeholder="Image URL" value={editForm.imageUrl || ''} onChange={e => setEditForm({...editForm, imageUrl: e.target.value})} />
                     <label className="flex items-center justify-center px-4 bg-white border border-zinc-200 rounded-xl cursor-pointer hover:bg-zinc-50">
                        <Upload size={20} className="text-zinc-500" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, true)} />
                     </label>
                   </div>
                   <input className="w-full p-3 border rounded-xl" placeholder="Project URL (e.g. https://...)" value={editForm.link || ''} onChange={e => setEditForm({...editForm, link: e.target.value})} />
                </div>

                <button type="button" onClick={saveEditing} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
                  <Save size={16} /> Save Changes
                </button>
              </div>
            ) : (
              // VIEW MODE
              <div className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                 {isAdmin && (
                    <div className="absolute top-0 right-0 z-50 flex gap-2 bg-white/90 backdrop-blur-xs p-2 rounded-xl shadow-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                      <button 
                        type="button"
                        onClick={(e) => { e.stopPropagation(); startEditing(area); }}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer shadow-2xs"
                        title="수정"
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleDelete(area); }}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 cursor-pointer shadow-2xs"
                        title="삭제"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                <Link 
                  to={`/research/${area.id}`}
                  className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden shadow-sm block group/img relative"
                >
                  <img 
                    src={area.imageUrl} 
                    alt={area.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-xs text-zinc-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                      자세히 보기
                    </span>
                  </div>
                </Link>

                <div className="w-full md:w-1/2 space-y-4">
                  <h3 className="text-2xl font-bold text-zinc-900">
                    <Link to={`/research/${area.id}`} className="hover:text-blue-600 transition-colors">
                      {area.title}
                    </Link>
                  </h3>
                  <p className="text-zinc-600 leading-relaxed text-lg">
                    {area.description}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap pt-1">
                    <Link 
                      to={`/research/${area.id}`} 
                      className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-xs group/btn"
                    >
                      <span>Read more about this project</span>
                      <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-0.5" />
                    </Link>
                    {area.link && area.link !== '#' && (
                      <a 
                        href={area.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 text-sm font-medium transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>외부 링크</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};