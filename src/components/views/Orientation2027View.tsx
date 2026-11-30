import React, { useState } from 'react';
import {
  TrendingUp,
  Target,
  Building2,
  ShieldCheck,
  Calendar,
  ChevronRight,
  AlertTriangle
} from 'lucide-react';
import {
  OVERALL_KPIS_2027,
  COMPARISON_TABLE_2027,
  PILLARS_2027,
  AREAS_2027,
  SHOWROOM_DIRECTIONS_2027,
  CEO_CONTROL_MECHANISM,
  ROADMAP_2027
} from '../../data/orientation2027Data';
import { AppIcon } from '../AppIcon';

type SectionTab = 'overview' | 'areas' | 'showrooms' | 'governance';

export const Orientation2027View: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionTab>('overview');
  const [selectedAreaCode, setSelectedAreaCode] = useState<string>('01');
  const [areaCategoryFilter, setAreaCategoryFilter] = useState<'ALL' | 'Kinh doanh' | 'Quản trị & Hỗ trợ'>('ALL');

  const filteredAreas = AREAS_2027.filter(
    (a) => areaCategoryFilter === 'ALL' || a.category === areaCategoryFilter
  );
  const currentArea = AREAS_2027.find((a) => a.code === selectedAreaCode) || AREAS_2027[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-10">
      {/* Page Header */}
      <div className="pt-6 pb-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F]">
        <div className="flex items-center gap-3.5 mb-2">
          <div className="p-2.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 shadow-2xs">
            <AppIcon name="strategy_knight" className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Định hướng điều hành năm 2027
            </h1>
            <p className="text-xs text-[#787774] dark:text-[#9B9A97] mt-0.5">
              THACO AUTO Nghệ An • Căn cứ Kế hoạch KD & QT QIV/2026 & QI/2027 (Update V8)
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Navigation */}
      <div className="flex items-center gap-2 border-b border-[#E9E9E7] dark:border-[#2F2F2F] overflow-x-auto">
        {[
          { id: 'overview' as SectionTab, label: 'I. Mục tiêu & 6 Trụ cột', icon: <Target className="w-4 h-4" /> },
          { id: 'areas' as SectionTab, label: 'II. Định hướng 11 Mảng hoạt động', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'showrooms' as SectionTab, label: 'III. Định hướng 4 Showroom', icon: <Building2 className="w-4 h-4" /> },
          { id: 'governance' as SectionTab, label: 'IV–V. Phương thức & Lộ trình 2027', icon: <ShieldCheck className="w-4 h-4" /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveSection(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeSection === t.id
                ? 'border-[#004B87] text-[#004B87] dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* SECTION I: OVERALL OBJECTIVES & 6 PILLARS */}
      {activeSection === 'overview' && (
        <div className="space-y-6">
          {/* 6 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OVERALL_KPIS_2027.map((kpi, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-1.5"
              >
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{kpi.label}</div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-bold text-[#111827] dark:text-white">{kpi.value}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Core Issue Callout */}
          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-gray-700 dark:text-gray-200 space-y-1 leading-relaxed">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                Vấn đề trọng tâm cần giải quyết năm 2027
              </div>
              <p>
                Doanh thu tăng <strong>14,2%</strong> nhưng LNST chỉ tăng <strong>6,7%</strong> (tỷ suất LNST/doanh thu giảm từ ~1,06% xuống 0,99%). Do đó, năm 2027 cần điều hành theo hướng tăng trưởng doanh số và thị phần đi đôi với <strong>nâng cao chất lượng lợi nhuận, năng suất lao động và hiệu quả sử dụng vốn</strong> — không đánh đổi hiệu quả kinh doanh thiếu kiểm soát để đạt doanh số.
              </p>
            </div>
          </div>

          {/* 6 Pillars + Comparison Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 6 Pillars */}
            <div className="lg:col-span-6 space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
                6 Trụ cột điều hành xuyên suốt
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PILLARS_2027.map((p) => (
                  <div
                    key={p.num}
                    className="p-3.5 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#004B87] text-white">
                        {p.num}
                      </span>
                      <h3 className="text-xs font-bold text-[#111827] dark:text-white">{p.title}</h3>
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison Table */}
            <div className="lg:col-span-6 space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
                So sánh chỉ tiêu 2026 vs Kế hoạch 2027
              </h2>
              <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 uppercase">
                      <th className="py-2.5 px-3">Chỉ tiêu</th>
                      <th className="py-2.5 px-3 text-right">Năm 2026</th>
                      <th className="py-2.5 px-3 text-right">KH 2027</th>
                      <th className="py-2.5 px-3 text-right">Tăng trưởng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {COMPARISON_TABLE_2027.map((row, idx) => (
                      <tr
                        key={idx}
                        className={
                          row.name.startsWith('Tổng') || row.name.startsWith('LNST')
                            ? 'bg-blue-50/50 dark:bg-blue-950/20 font-bold'
                            : 'hover:bg-gray-50/70 dark:hover:bg-[#262626]'
                        }
                      >
                        <td className="py-2 px-3 text-gray-800 dark:text-gray-100">{row.name}</td>
                        <td className="py-2 px-3 text-right font-mono text-gray-600 dark:text-gray-300">{row.y2026}</td>
                        <td className="py-2 px-3 text-right font-mono font-semibold text-[#004B87] dark:text-blue-400">
                          {row.kh2027}
                        </td>
                        <td className="py-2 px-3 text-right font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          +{row.growth}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION II: 11 BUSINESS & MANAGEMENT AREAS */}
      {activeSection === 'areas' && (
        <div className="space-y-4">
          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {(['ALL', 'Kinh doanh', 'Quản trị & Hỗ trợ'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setAreaCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  areaCategoryFilter === cat
                    ? 'bg-[#004B87] text-white border-[#004B87]'
                    : 'bg-white dark:bg-[#202020] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                }`}
              >
                {cat === 'ALL' ? `Tất cả (${AREAS_2027.length})` : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Area List */}
            <div className="lg:col-span-4 space-y-1.5 bg-white dark:bg-[#202020] p-3 rounded-2xl border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs">
              {filteredAreas.map((area) => {
                const isSelected = currentArea.code === area.code;
                return (
                  <button
                    key={area.code}
                    onClick={() => setSelectedAreaCode(area.code)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                      isSelected
                        ? 'bg-[#004B87] text-white border-[#004B87]'
                        : 'bg-transparent text-gray-700 dark:text-gray-200 border-transparent hover:bg-gray-50 dark:hover:bg-[#282828]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-mono opacity-75 mr-1.5">{area.code}.</span>
                      {area.title}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </button>
                );
              })}
            </div>

            {/* Right Detail */}
            <div className="lg:col-span-8 bg-white dark:bg-[#202020] rounded-2xl border border-[#E9E9E7] dark:border-[#2F2F2F] p-5 shadow-2xs space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
                  Mảng {currentArea.code} • {currentArea.category}
                </span>
                <h2 className="text-lg font-bold text-[#111827] dark:text-white mt-1.5">
                  {currentArea.title}
                </h2>
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed bg-[#F7F6F3] dark:bg-[#262626] p-3 rounded-xl border border-gray-200/70 dark:border-gray-700">
                  <strong>Định hướng:</strong> {currentArea.orientation}
                </p>
              </div>

              {currentArea.kpis && (
                <div className="flex flex-wrap gap-2">
                  {currentArea.kpis.map((kpi, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50"
                    >
                      {kpi}
                    </span>
                  ))}
                </div>
              )}

              <div className="border border-gray-200 dark:border-[#333] rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 uppercase">
                      <th className="py-2.5 px-3 w-44">Nội dung</th>
                      <th className="py-2.5 px-3">Định hướng điều hành năm 2027</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {currentArea.rows.map((r, i) => (
                      <tr key={i} className="hover:bg-gray-50/70 dark:hover:bg-[#262626]">
                        <td className="py-2.5 px-3 font-semibold text-[#004B87] dark:text-blue-300 align-top">
                          {r.topic}
                        </td>
                        <td className="py-2.5 px-3 text-gray-700 dark:text-gray-200 leading-relaxed">
                          {r.direction}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {currentArea.note && (
                <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                  <strong>Lưu ý trọng tâm:</strong> {currentArea.note}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION III: SHOWROOMS */}
      {activeSection === 'showrooms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SHOWROOM_DIRECTIONS_2027.map((sr) => (
            <div
              key={sr.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-base font-bold text-[#111827] dark:text-white">{sr.name}</h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
                  {sr.brands}
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                {sr.direction}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* SECTION IV & V: CEO CONTROL MECHANISM & 2027 ROADMAP */}
      {activeSection === 'governance' && (
        <div className="space-y-6">
          {/* 4 Levels */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
              IV. Phương thức điều hành 4 cấp độ & Cơ chế kiểm soát của Tổng Giám đốc
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { lv: 'Cấp 1', title: 'TỔNG GIÁM ĐỐC', desc: 'Chiến lược – Mục tiêu – Quyết định – Kiểm soát' },
                { lv: 'Cấp 2', title: 'QUẢN LÝ MẢNG HOẠT ĐỘNG', desc: 'Giải pháp chuyên môn – Kế hoạch – KPI – Hiệu quả' },
                { lv: 'Cấp 3', title: '4 SHOWROOM TRỰC THUỘC', desc: 'Tổ chức thực hiện tại Sân Bay, Lê Lợi, Hưng Nguyên, Diễn Châu' },
                { lv: 'Cấp 4', title: 'TỪNG VỊ TRÍ CÔNG VIỆC', desc: 'Nhiệm vụ – Năng suất – Chất lượng – Kết quả' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] border border-gray-200 dark:border-gray-700 space-y-1"
                >
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#004B87] text-white">
                    {item.lv}
                  </span>
                  <h3 className="text-xs font-bold text-[#111827] dark:text-white pt-1">{item.title}</h3>
                  <p className="text-[11px] text-gray-600 dark:text-gray-300">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="border border-gray-200 dark:border-[#333] rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 uppercase">
                    <th className="py-2.5 px-4 w-36">Tần suất</th>
                    <th className="py-2.5 px-4">Nội dung TGĐ kiểm soát</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {CEO_CONTROL_MECHANISM.map((row, i) => (
                    <tr key={i}>
                      <td className="py-2.5 px-4 font-bold text-[#004B87] dark:text-blue-400">{row.freq}</td>
                      <td className="py-2.5 px-4 text-gray-700 dark:text-gray-200">{row.content}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2027 Roadmap */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              V. Lộ trình điều hành năm 2027
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ROADMAP_2027.map((q) => (
                <div
                  key={q.quarter}
                  className="p-4 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] border border-gray-200 dark:border-gray-700 space-y-2"
                >
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#004B87] text-white">
                    {q.quarter}
                  </span>
                  <h3 className="text-xs font-bold text-[#111827] dark:text-white pt-1">{q.title}</h3>
                  <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">{q.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
