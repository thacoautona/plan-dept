import React, { useState } from 'react';
import {
  TrendingUp,
  Target,
  Building2,
  ShieldCheck,
  Calendar,
  ChevronRight,
  AlertTriangle,
  BarChart3,
  Users
} from 'lucide-react';
import {
  OVERALL_KPIS_2027,
  COMPARISON_TABLE_2027,
  QUARTER1_BRAND_METRICS,
  HR_PLAN_2027,
  PILLARS_2027,
  AREAS_2027,
  SHOWROOM_DIRECTIONS_2027,
  CEO_CONTROL_MECHANISM,
  ROADMAP_2027
} from '../../data/orientation2027Data';
import { AppIcon } from '../AppIcon';

type SectionTab = 'overview' | 'q1_2027' | 'areas' | 'showrooms' | 'hr' | 'governance';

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
              THACO AUTO Nghệ An • Cập nhật theo Kế hoạch KD & QT T12/2026 & QI/2027 (Bản FF FN)
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Navigation */}
      <div className="flex items-center gap-2 border-b border-[#E9E9E7] dark:border-[#2F2F2F] overflow-x-auto">
        {[
          { id: 'overview' as SectionTab, label: 'I. Mục tiêu & 6 Trụ cột', icon: <Target className="w-4 h-4" /> },
          { id: 'q1_2027' as SectionTab, label: 'II. Chỉ tiêu Quý I & Năm 2027', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'areas' as SectionTab, label: 'III. Định hướng 11 Mảng', icon: <TrendingUp className="w-4 h-4" /> },
          { id: 'showrooms' as SectionTab, label: 'IV. 4 Showroom (2027)', icon: <Building2 className="w-4 h-4" /> },
          { id: 'hr' as SectionTab, label: 'V. Nhân sự 2026–2027', icon: <Users className="w-4 h-4" /> },
          { id: 'governance' as SectionTab, label: 'VI. Phương thức & Lộ trình', icon: <ShieldCheck className="w-4 h-4" /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveSection(t.id)}
            className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OVERALL_KPIS_2027.map((kpi, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-1.5"
              >
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{kpi.label}</div>
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="text-2xl font-bold text-[#111827] dark:text-white">{kpi.value}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-gray-700 dark:text-gray-200 space-y-1 leading-relaxed">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                Trọng tâm điều hành năm 2027 (Bản FF FN)
              </div>
              <p>
                Kiểm soát chi phí theo từng thương hiệu, mảng hoạt động, showroom; điều hành tăng <strong>DTHHCL</strong>; xử lý dứt điểm 10 xe Peugeot tồn hồ sơ và kiểm soát tình trạng hủy XHĐ, tiến độ thanh toán để đảm bảo dòng tiền — đưa lợi nhuận toàn Công ty tăng từ <strong>28,0 tỷ (2026)</strong> lên <strong>33,8 tỷ (2027, ↑ 20,7%)</strong>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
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

            <div className="lg:col-span-7 space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
                So sánh chỉ tiêu 2026 vs T1/2027 – Quý I/2027 – Năm 2027
              </h2>
              <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 uppercase">
                        <th className="py-2.5 px-3">Chỉ tiêu</th>
                        <th className="py-2.5 px-3 text-right">Năm 2026</th>
                        <th className="py-2.5 px-3 text-right">T1/2027</th>
                        <th className="py-2.5 px-3 text-right">Quý I/2027</th>
                        <th className="py-2.5 px-3 text-right">Năm 2027</th>
                        <th className="py-2.5 px-3 text-right">Tăng trưởng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {COMPARISON_TABLE_2027.map((row, idx) => (
                        <tr
                          key={idx}
                          className={
                            row.name.startsWith('Tổng')
                              ? 'bg-blue-50/50 dark:bg-blue-950/20 font-bold'
                              : 'hover:bg-gray-50/70 dark:hover:bg-[#262626]'
                          }
                        >
                          <td className="py-2 px-3 text-gray-800 dark:text-gray-100">{row.name}</td>
                          <td className="py-2 px-3 text-right font-mono text-gray-600 dark:text-gray-300">{row.y2026}</td>
                          <td className="py-2 px-3 text-right font-mono text-gray-700 dark:text-gray-200">{row.t1_2027}</td>
                          <td className="py-2 px-3 text-right font-mono text-purple-700 dark:text-purple-400 font-semibold">{row.q1_2027}</td>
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
        </div>
      )}

      {/* SECTION II: QUARTER 1 & FULL YEAR 2027 DETAILS */}
      {activeSection === 'q1_2027' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
            <div className="px-4 py-3 bg-[#FFFCD5]/70 dark:bg-[#2A2818] border-b border-[#E9E9E7] dark:border-[#333] flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold text-[#111827] dark:text-white">
                CHỈ TIÊU CHI TIẾT T1/2027, QUÝ I/2027 & CẢ NĂM 2027 THEO THƯƠNG HIỆU / MẢNG
              </span>
              <span className="text-[11px] font-semibold text-[#004B87] dark:text-blue-400">
                Quý I/2027: 985 xe • DT 640 tỷ • LN 6,3 tỷ
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-center border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                    <th className="py-2.5 px-3 text-left">Thương hiệu / Mảng</th>
                    <th className="py-2.5 px-2">KH T1/2027</th>
                    <th className="py-2.5 px-2 text-[#004B87] dark:text-blue-400">KH Q1/2027</th>
                    <th className="py-2.5 px-2 text-emerald-700 dark:text-emerald-400">KH Năm 2027</th>
                    <th className="py-2.5 px-2">DT Q1/2027</th>
                    <th className="py-2.5 px-2">DT Năm 2027</th>
                    <th className="py-2.5 px-2">LNTT Q1/2027</th>
                    <th className="py-2.5 px-2">LNTT Năm 2027</th>
                    <th className="py-2.5 px-2">Hòa vốn Q1 / Năm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {QUARTER1_BRAND_METRICS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/70 dark:hover:bg-[#262626]">
                      <td className="py-2.5 px-3 text-left font-bold text-gray-900 dark:text-white">{row.name}</td>
                      <td className="py-2.5 px-2 font-mono">{row.t1_2027}</td>
                      <td className="py-2.5 px-2 font-mono font-bold text-[#004B87] dark:text-blue-400">{row.q1_2027}</td>
                      <td className="py-2.5 px-2 font-mono font-bold text-emerald-700 dark:text-emerald-400">{row.y2027}</td>
                      <td className="py-2.5 px-2 font-mono">{row.revQ1}</td>
                      <td className="py-2.5 px-2 font-mono">{row.rev2027}</td>
                      <td className={`py-2.5 px-2 font-mono font-semibold ${row.profitQ1.startsWith('-') ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                        {row.profitQ1}
                      </td>
                      <td className={`py-2.5 px-2 font-mono font-semibold ${row.profit2027.startsWith('-') ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                        {row.profit2027}
                      </td>
                      <td className="py-2.5 px-2 font-mono text-gray-500">
                        {row.breakEvenQ1} / {row.breakEven2027}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION III: 11 BUSINESS & MANAGEMENT AREAS */}
      {activeSection === 'areas' && (
        <div className="space-y-4">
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

      {/* SECTION IV: SHOWROOMS 2027 */}
      {activeSection === 'showrooms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SHOWROOM_DIRECTIONS_2027.map((sr) => (
            <div
              key={sr.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-3"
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

              <div className="grid grid-cols-4 gap-2 text-center py-2.5 px-2 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] text-[11px]">
                <div>
                  <div className="text-[10px] text-gray-400">2025</div>
                  <div className="font-bold">{sr.y2025.ds}</div>
                  <div className="text-[10px] text-gray-500">{sr.y2025.dt} • LN {sr.y2025.ln}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400">2026</div>
                  <div className="font-bold">{sr.y2026.ds}</div>
                  <div className="text-[10px] text-gray-500">{sr.y2026.dt} • LN {sr.y2026.ln}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400">T1/2027</div>
                  <div className="font-bold text-purple-700 dark:text-purple-400">{sr.t1_2027.ds}</div>
                  <div className="text-[10px] text-gray-500">{sr.t1_2027.dt} • LN {sr.t1_2027.ln}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-400">KH 2027</div>
                  <div className="font-bold text-[#004B87] dark:text-blue-400">{sr.y2027.ds}</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                    {sr.y2027.dt} • LN {sr.y2027.ln}
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-gray-500 dark:text-gray-400">
                <strong>Cơ cấu 2027:</strong> {sr.y2027.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION V: HR 2026 - 2027 */}
      {activeSection === 'hr' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F]">
              <div className="text-xs text-gray-500">Nhân sự hiện hữu</div>
              <div className="text-2xl font-bold text-[#111827] dark:text-white mt-1">295 NS</div>
              <div className="text-[11px] text-gray-500 mt-0.5">Quỹ lương: 3,55 tỷ đồng/tháng</div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F]">
              <div className="text-xs text-gray-500">Định biên Quý I/2027</div>
              <div className="text-2xl font-bold text-[#004B87] dark:text-blue-400 mt-1">306 NS</div>
              <div className="text-[11px] text-gray-500 mt-0.5">Tuyển Q1/2027: +8 NS (6 BH xe, 2 DVPT)</div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F]">
              <div className="text-xs text-gray-500">Dự kiến cuối năm 2027</div>
              <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">312 NS</div>
              <div className="text-[11px] text-gray-500 mt-0.5">Quỹ lương: 3,63 tỷ đồng/tháng</div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-center border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                    <th className="py-2.5 px-3 text-left">Bộ phận</th>
                    <th className="py-2.5 px-2">01/01/2026</th>
                    <th className="py-2.5 px-2">Tuyển 2026</th>
                    <th className="py-2.5 px-2">Nghỉ 2026</th>
                    <th className="py-2.5 px-2">Tỷ lệ nghỉ</th>
                    <th className="py-2.5 px-2">Hiện hữu</th>
                    <th className="py-2.5 px-2">31/12/2026</th>
                    <th className="py-2.5 px-2">Tuyển Q1/27</th>
                    <th className="py-2.5 px-2 text-[#004B87] dark:text-blue-400">31/03/2027</th>
                    <th className="py-2.5 px-2 text-emerald-700 dark:text-emerald-400">31/12/2027</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {HR_PLAN_2027.map((r, i) => (
                    <tr key={i} className={r.dept.startsWith('TỔNG') ? 'bg-blue-50/50 dark:bg-blue-950/30 font-bold' : ''}>
                      <td className="py-2.5 px-3 text-left">{r.dept}</td>
                      <td className="py-2.5 px-2 font-mono">{r.start2026}</td>
                      <td className="py-2.5 px-2 font-mono">{r.hired2026}</td>
                      <td className="py-2.5 px-2 font-mono">{r.resigned2026}</td>
                      <td className="py-2.5 px-2 font-mono text-rose-600">{r.turnoverRate}</td>
                      <td className="py-2.5 px-2 font-mono">{r.current}</td>
                      <td className="py-2.5 px-2 font-mono">{r.end2026}</td>
                      <td className="py-2.5 px-2 font-mono">+{r.hireQ1}</td>
                      <td className="py-2.5 px-2 font-mono font-bold text-[#004B87] dark:text-blue-400">{r.endQ1_2027}</td>
                      <td className="py-2.5 px-2 font-mono font-bold text-emerald-700 dark:text-emerald-400">{r.end2027}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION VI: CEO CONTROL MECHANISM & 2027 ROADMAP */}
      {activeSection === 'governance' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
              Phương thức điều hành 4 cấp độ & Cơ chế kiểm soát của Tổng Giám đốc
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

          <div className="p-5 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Lộ trình điều hành năm 2027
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
