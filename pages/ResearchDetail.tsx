import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLab } from '../context/LabContext';
import { RESEARCH_AREAS, LAB_NAME, UNIVERSITY_NAME_KO } from '../constants';
import { ResearchArea } from '../types';
import { uploadImageFile } from '../utils/imageUtils';
import { 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  Calendar, 
  Target, 
  BookOpen, 
  GraduationCap, 
  Microscope, 
  Award, 
  Pencil, 
  Save, 
  X, 
  Upload, 
  CheckCircle2, 
  Tag, 
  Users,
  Building2
} from 'lucide-react';

export const ResearchDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { researchAreas, publications, members, isAdmin, updateResearchArea } = useLab();

  // Scroll to top when mounted or when ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  // Find area in state, or fallback to constant
  const matchedArea = researchAreas.find(a => a.id === id) || RESEARCH_AREAS.find(a => a.id === id);

  // State for admin editing
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<ResearchArea> & {
    objectivesText?: string;
    keyTopicsText?: string;
  }>({});

  if (!matchedArea) {
    return (
      <div className="py-20 text-center space-y-6 animate-in fade-in">
        <h2 className="text-2xl font-bold text-zinc-800">해당 연구 프로젝트를 찾을 수 없습니다.</h2>
        <p className="text-zinc-500">요청하신 연구 분야가 삭제되었거나 잘못된 경로입니다.</p>
        <Link 
          to="/research" 
          className="inline-flex items-center gap-2 bg-zinc-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft size={16} /> 연구 분야 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  // ONLY allow fallback if the project ID strictly matches a predefined seed project in constants.ts
  const defaultData = RESEARCH_AREAS.find(r => r.id === matchedArea.id);

  // Resolved merged fields - NO fabricated defaults! If empty, sections are hidden.
  const title = matchedArea.title;
  const description = matchedArea.description;
  const imageUrl = matchedArea.imageUrl || defaultData?.imageUrl || '';
  const period = matchedArea.period || defaultData?.period || '';
  const fullDescription = matchedArea.fullDescription || defaultData?.fullDescription || description;
  const objectives = (matchedArea.objectives && matchedArea.objectives.length > 0) 
    ? matchedArea.objectives 
    : (defaultData?.objectives || []);
  const keyTopics = (matchedArea.keyTopics && matchedArea.keyTopics.length > 0) 
    ? matchedArea.keyTopics 
    : (defaultData?.keyTopics || []);
  const methodology = matchedArea.methodology || defaultData?.methodology || '';
  const funding = matchedArea.funding || defaultData?.funding || '';
  const externalLink = matchedArea.link && matchedArea.link !== '#' ? matchedArea.link : null;

  // Related publications - only show if there is an exact tag match
  const relatedPubs = publications.filter(p => {
    if (keyTopics.length === 0) return false;
    const pubTags = (p.tags || []).map(t => t.toLowerCase().trim());
    const areaTopics = keyTopics.map(t => t.toLowerCase().trim());
    return areaTopics.some(topic => topic.length > 2 && pubTags.includes(topic));
  }).slice(0, 4);

  // Other research projects for bottom navigation
  const otherProjects = (researchAreas.length > 0 ? researchAreas : RESEARCH_AREAS)
    .filter(a => a.id !== matchedArea.id);

  // Professor / PI & Institution default values
  const defaultPI = "유성은 교수 (Dr. Sungeun You)";
  const defaultInstitution = `${UNIVERSITY_NAME_KO} ${LAB_NAME}`;

  const principalInvestigator = matchedArea.principalInvestigator || defaultData?.principalInvestigator || defaultPI;
  const institution = matchedArea.institution || defaultData?.institution || defaultInstitution;

  // Initialize edit form
  const handleOpenEdit = () => {
    setEditForm({
      title: matchedArea.title,
      description: matchedArea.description,
      imageUrl: matchedArea.imageUrl || '',
      link: matchedArea.link || '',
      period: period,
      fullDescription: fullDescription,
      methodology: methodology,
      funding: funding,
      principalInvestigator: principalInvestigator,
      institution: institution,
      objectivesText: objectives.join('\n'),
      keyTopicsText: keyTopics.join(', ')
    });
    setIsEditing(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const uploadedUrl = await uploadImageFile(file, 'research');
        setEditForm(prev => ({ ...prev, imageUrl: uploadedUrl }));
      } catch (err: any) {
        alert('이미지 업로드 실패: ' + (err?.message || ''));
      }
    }
  };

  const handleSaveEdit = async () => {
    if (!editForm.title?.trim()) {
      alert('프로젝트 제목을 입력해주세요.');
      return;
    }

    const cleanObjectives = (editForm.objectivesText || '')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const cleanTopics = (editForm.keyTopicsText || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    await updateResearchArea(matchedArea.id, {
      title: editForm.title.trim(),
      description: editForm.description?.trim() || '',
      imageUrl: editForm.imageUrl?.trim() || imageUrl,
      link: editForm.link?.trim() || '#',
      period: editForm.period?.trim() || 'Active Project',
      fullDescription: editForm.fullDescription?.trim() || '',
      methodology: editForm.methodology?.trim() || '',
      funding: editForm.funding?.trim() || '',
      principalInvestigator: editForm.principalInvestigator?.trim() || defaultPI,
      institution: editForm.institution?.trim() || defaultInstitution,
      objectives: cleanObjectives,
      keyTopics: cleanTopics
    });

    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-16 animate-in fade-in duration-500">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <Link 
          to="/research" 
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>연구 분야 목록으로 돌아가기</span>
        </Link>
        
        {isAdmin && !isEditing && (
          <button
            type="button"
            onClick={handleOpenEdit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <Pencil size={13} />
            <span>프로젝트 정보 수정</span>
          </button>
        )}
      </div>

      {/* Admin Edit Modal / Panel */}
      {isEditing && (
        <div className="p-6 bg-blue-50/60 border-2 border-blue-500/80 rounded-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-blue-200 pb-3">
            <h3 className="font-bold text-base text-blue-900 flex items-center gap-2">
              <Pencil size={16} /> 프로젝트 상세 정보 수정
            </h3>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)}
              className="text-zinc-400 hover:text-zinc-700 cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">프로젝트 명 (Title)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                value={editForm.title || ''}
                onChange={e => setEditForm({ ...editForm, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 기간 (Period)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="예: 2022 - Present"
                value={editForm.period || ''}
                onChange={e => setEditForm({ ...editForm, period: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">한 줄 요약 (Short Summary)</label>
            <textarea
              className="w-full p-2.5 border rounded-lg text-sm bg-white h-20"
              value={editForm.description || ''}
              onChange={e => setEditForm({ ...editForm, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 배경 및 심층 설명 (Full Description)</label>
            <textarea
              className="w-full p-2.5 border rounded-lg text-sm bg-white h-32 leading-relaxed"
              value={editForm.fullDescription || ''}
              onChange={e => setEditForm({ ...editForm, fullDescription: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">핵심 연구 목표 (Objectives - 한 줄에 하나씩 입력)</label>
            <textarea
              className="w-full p-2.5 border rounded-lg text-sm bg-white h-24"
              placeholder="목표 1&#10;목표 2&#10;목표 3"
              value={editForm.objectivesText || ''}
              onChange={e => setEditForm({ ...editForm, objectivesText: e.target.value })}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">핵심 키워드/주제 (쉼표로 구분)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="PFA, 위기개입, 재난심리"
                value={editForm.keyTopicsText || ''}
                onChange={e => setEditForm({ ...editForm, keyTopicsText: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 지원 / 연구비 (Funding)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="예: 한국연구재단(NRF) 지원"
                value={editForm.funding || ''}
                onChange={e => setEditForm({ ...editForm, funding: e.target.value })}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 책임자 (Principal Investigator)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="예: 유성은 교수 (Dr. Sungeun You)"
                value={editForm.principalInvestigator || ''}
                onChange={e => setEditForm({ ...editForm, principalInvestigator: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 기관 / 주관 (Institution)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="예: 충북대학교 심리학과 HBC Lab"
                value={editForm.institution || ''}
                onChange={e => setEditForm({ ...editForm, institution: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">연구 방법론 (Methodology)</label>
            <textarea
              className="w-full p-2.5 border rounded-lg text-sm bg-white h-20"
              placeholder="예: 준실험 설계, 생체신호(HRV) 측정, 종단 코호트 분석"
              value={editForm.methodology || ''}
              onChange={e => setEditForm({ ...editForm, methodology: e.target.value })}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">대표 이미지 URL 또는 파일 업로드</label>
              <div className="flex gap-2">
                <input
                  className="flex-1 p-2.5 border rounded-lg text-xs bg-white"
                  placeholder="https://..."
                  value={editForm.imageUrl || ''}
                  onChange={e => setEditForm({ ...editForm, imageUrl: e.target.value })}
                />
                <label className="flex items-center justify-center px-3 bg-white border rounded-lg cursor-pointer hover:bg-zinc-50">
                  <Upload size={16} className="text-zinc-600" />
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">외부 프로젝트 링크 (선택 사항)</label>
              <input
                className="w-full p-2.5 border rounded-lg text-sm bg-white"
                placeholder="https://..."
                value={editForm.link || ''}
                onChange={e => setEditForm({ ...editForm, link: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={handleSaveEdit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Save size={15} /> 변경사항 저장
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-white border border-zinc-200 text-zinc-700 px-4 py-2 rounded-xl text-sm hover:bg-zinc-50 cursor-pointer"
            >
              취소
            </button>
          </div>
        </div>
      )}

      {/* Project Header */}
      <header className="space-y-5">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200 tracking-wide uppercase">
            RESEARCH PROJECT
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full">
            <Calendar size={13} className="text-zinc-400" />
            {period}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight leading-tight">
          {title}
        </h1>

        <p className="text-lg sm:text-xl text-zinc-600 font-light leading-relaxed">
          {description}
        </p>

        {/* Quick Meta Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 bg-zinc-50 border border-zinc-200/80 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <Building2 size={14} /> 연구 기관 / 주관
            </div>
            <p className="text-sm font-semibold text-zinc-800">{institution}</p>
          </div>

          <div className="p-3.5 bg-zinc-50 border border-zinc-200/80 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
              <GraduationCap size={14} /> 연구 책임자
            </div>
            <p className="text-sm font-semibold text-zinc-800">{principalInvestigator}</p>
          </div>

          {funding && (
            <div className="p-3.5 bg-zinc-50 border border-zinc-200/80 rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
                <Award size={14} /> 연구 지원
              </div>
              <p className="text-sm font-semibold text-zinc-800 truncate" title={funding}>{funding}</p>
            </div>
          )}
        </div>

        {externalLink && (
          <div className="pt-1">
            <a
              href={externalLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl text-xs font-medium transition-colors shadow-sm"
            >
              <span>프로젝트 외부 웹사이트 방문</span>
              <ExternalLink size={13} />
            </a>
          </div>
        )}
      </header>

      {/* Featured Banner Image - Only if image exists */}
      {imageUrl && (
        <div className="w-full aspect-[21/10] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-zinc-200 shadow-sm bg-zinc-100 relative group">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
        </div>
      )}

      {/* Main Content Sections */}
      <div className="space-y-12 divide-y divide-zinc-100">
        {/* Section 1: Overview & Background */}
        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2.5">
            <BookOpen size={22} className="text-blue-600" />
            연구 배경 및 개요
          </h2>
          <div className="prose max-w-none text-zinc-700 leading-relaxed space-y-4">
            <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line">
              {fullDescription}
            </p>
          </div>
        </section>

        {/* Section 2: Core Research Objectives - ONLY if objectives exist */}
        {objectives.length > 0 && (
          <section className="space-y-5 pt-10">
            <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2.5">
              <Target size={22} className="text-blue-600" />
              핵심 연구 목표
            </h2>
            <div className="grid sm:grid-cols-1 gap-3.5">
              {objectives.map((obj, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-zinc-50/80 border border-zinc-200/80 hover:border-blue-200 hover:bg-blue-50/20 transition-colors"
                >
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-medium">
                    {obj}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 3: Key Research Topics & Methodology - ONLY if either exists */}
        {(keyTopics.length > 0 || methodology) && (
          <section className="space-y-6 pt-10">
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Key Topics */}
              {keyTopics.length > 0 && (
                <div className="space-y-3.5">
                  <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                    <Tag size={18} className="text-blue-600" />
                    세부 연구 주제 (Key Topics)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {keyTopics.map((topic, idx) => (
                      <span 
                        key={idx}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-xs font-medium border border-zinc-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Methodology */}
              {methodology && (
                <div className="space-y-3.5">
                  <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                    <Microscope size={18} className="text-blue-600" />
                    연구 방법론 (Methodology)
                  </h3>
                  <div className="p-4 bg-zinc-50 border border-zinc-200/80 rounded-xl">
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                      {methodology}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Section 4: Related Lab Publications */}
        {relatedPubs.length > 0 && (
          <section className="space-y-5 pt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2.5">
                <GraduationCap size={22} className="text-blue-600" />
                관련 연구실 논문 및 발표
              </h2>
              <Link 
                to="/publications" 
                className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
              >
                전체 논문 보기 <ArrowRight size={13} />
              </Link>
            </div>

            <div className="space-y-3">
              {relatedPubs.map((pub) => (
                <div 
                  key={pub.id}
                  className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 transition-shadow space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-blue-700">{pub.year}</span>
                    <span className="text-[11px] text-zinc-400">{pub.venue}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-900">{pub.title}</h4>
                  <p className="text-xs text-zinc-500">{pub.authors.join(', ')}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Bottom Other Projects Navigation */}
      {otherProjects.length > 0 && (
        <div className="pt-12 border-t border-zinc-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900">다른 연구 분야 둘러보기</h3>
            <Link to="/research" className="text-xs text-zinc-500 hover:text-zinc-900 font-medium">
              전체 목록 보기
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                to={`/research/${other.id}`}
                className="p-4 rounded-2xl border border-zinc-200 hover:border-blue-300 hover:bg-blue-50/20 transition-all flex gap-4 items-center group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-100 border border-zinc-200">
                  <img 
                    src={other.imageUrl} 
                    alt={other.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">Research Area</span>
                  <h4 className="text-sm font-bold text-zinc-900 truncate group-hover:text-blue-600 transition-colors">
                    {other.title}
                  </h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 mt-0.5">
                    {other.description}
                  </p>
                </div>
                <ArrowRight size={16} className="text-zinc-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
