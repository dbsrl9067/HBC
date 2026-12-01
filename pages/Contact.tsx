import React from 'react';
import { MapPin, Mail, Phone, ExternalLink, Navigation } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 max-w-5xl">
      <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight mb-4">CONTACT</h1>
      <div className="space-y-1 text-base sm:text-lg text-zinc-600 mb-10 leading-relaxed">
        <p>Feel free to reach out for research inquiries or collaboration opportunities.</p>
        <p className="text-sm sm:text-base text-zinc-500">연구 및 협업 관련 문의사항이나 연구실에 대해 궁금하신 점이 있으시면 언제든 연락해 주시기 바랍니다.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {/* Left Column: Lab Information */}
        <div className="bg-zinc-50 p-6 sm:p-7 rounded-2xl border border-zinc-100 flex flex-col justify-between h-full space-y-6">
          <div className="space-y-6">
            <h2 className="font-bold text-zinc-900 text-lg">연구실 정보 (Lab Info)</h2>
            
            <div className="flex items-start gap-4">
              <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-zinc-900">연구실 위치</p>
                <p className="text-zinc-700 text-sm mt-0.5 leading-relaxed font-medium">
                  충북 청주시 서원구 충대로 1<br />
                  충북대학교 사회과학대학(N15) 459호
                </p>
                <p className="text-zinc-500 text-xs mt-1">
                  Social Science Building (N15), Room 459, Chungbuk National University
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-blue-600 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-zinc-900">이메일</p>
                <a href="mailto:syou@chungbuk.ac.kr" className="text-zinc-700 text-sm hover:text-blue-600 transition-colors font-medium">
                  syou@chungbuk.ac.kr
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-blue-600 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-zinc-900">학과 사무실 전화</p>
                <p className="text-zinc-700 text-sm font-medium">043-261-2188 (심리학과)</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200/70">
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed bg-white p-3.5 rounded-xl border border-zinc-200/80">
              방문 상담이나 연구 관련 미팅을 희망하시는 경우, 사전에 이메일로 연락 주시면 보다 원활한 안내가 가능합니다.
            </p>
          </div>
        </div>

        {/* Right Column: Campus Map */}
        <div className="bg-zinc-50 p-6 sm:p-7 rounded-2xl border border-zinc-100 flex flex-col justify-between h-full space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-zinc-900 text-lg flex items-center gap-2">
              <Navigation size={18} className="text-blue-600" />
              <span>오시는 길 (Campus Map)</span>
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg">
              사회과학대학 (N15)
            </span>
          </div>

          {/* Interactive Map Iframe */}
          <div className="relative flex-1 w-full min-h-[260px] rounded-xl overflow-hidden border border-zinc-200 shadow-2xs bg-white">
            <iframe
              title="충북대학교 사회과학대학 지도"
              src="https://maps.google.com/maps?q=충청북도+청주시+서원구+충대로+1+충북대학교+사회과학대학&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[260px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* External Map Shortcut Links */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-200/70">
            <span className="text-xs text-zinc-500 font-medium">길찾기 바로가기:</span>
            <div className="flex items-center gap-2">
              <a
                href="https://map.kakao.com/link/search/충북대학교 사회과학대학"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 transition-colors shadow-2xs"
              >
                <span>카카오맵</span>
                <ExternalLink size={12} />
              </a>
              <a
                href="https://map.naver.com/v5/search/충북대학교 사회과학대학"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 transition-colors shadow-2xs"
              >
                <span>네이버 지도</span>
                <ExternalLink size={12} />
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=충북대학교+사회과학대학"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 transition-colors shadow-2xs"
              >
                <span>Google 지도</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};