import React from 'react';
import {
  Calendar,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { GovernanceDoc } from '../../types';
import {
  DecPlanData,
  sumDecVehicles,
  calcPct
} from '../../data/weeklyPlanData';
import { SYSTEM_DATABASE_FILES } from '../../data/databaseData';
import { ActiveTab } from '../Sidebar';
import { AppIcon } from '../AppIcon';

// Department color map
const DEPT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  KDDL: { bg: '#FFC5C5', text: '#801A1A', border: '#FCA5A5' },
  KDTB: { bg: '#FFC5C5', text: '#801A1A', border: '#FCA5A5' },
  DVDL: { bg: '#BFBFBF', text: '#2D3748', border: '#A0AEC0' },
  DVTB: { bg: '#BFBFBF', text: '#2D3748', border: '#A0AEC0' },
  QSD: { bg: '#BFBFBF', text: '#2D3748', border: '#A0AEC0' },
  TCKT: { bg: '#FFFCD5', text: '#744210', border: '#F6E05E' },
  HCNS: { bg: '#FFFCD5', text: '#744210', border: '#F6E05E' },
  NVKH: { bg: '#FFFCD5', text: '#744210', border: '#F6E05E' },
  MKT: { bg: '#FFFCD5', text: '#744210', border: '#F6E05E' },
  NVCN: { bg: '#E1FFFF', text: '#234E52', border: '#81E6D9' },
  VPDH: { bg: '#DBEAFE', text: '#1E40AF', border: '#93C5FD' }
};

interface DashboardViewProps {
  decPlan: DecPlanData;
  docs: GovernanceDoc[];
  onNavigateTab: (tab: ActiveTab) => void;
}

function parseVnDate(dateStr?: string): number {
  if (!dateStr) return 0;
  const m = dateStr.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime();
  }
  const y = dateStr.match(/(\d{4})/);
  return y ? new Date(Number(y[1]), 0, 1).getTime() : 0;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  decPlan,
  docs,
  onNavigateTab
}) => {
  const dlTotal = sumDecVehicles(decPlan.vehicles, 'DL');
  const tbTotal = sumDecVehicles(decPlan.vehicles, 'TB');
  const dvptDl = decPlan.services[0];
  const dvptTb = decPlan.services[1];

  const dlPct = calcPct(dlTotal.thT12, dlTotal.khT12);
  const tbPct = calcPct(tbTotal.thT12, tbTotal.khT12);
  const dvptDlPct = calcPct(dvptDl.thT12, dvptDl.khT12);
  const dvptTbPct = calcPct(dvptTb.thT12, dvptTb.khT12);

  const latestDocs = React.useMemo(
    () =>
      [...docs]
        .sort((a, b) => parseVnDate(b.effectiveDate) - parseVnDate(a.effectiveDate))
        .slice(0, 4),
    [docs]
  );

  const latestDatabaseFiles = React.useMemo(() => {
    let userFiles: typeof SYSTEM_DATABASE_FILES = [];
    try {
      const saved = localStorage.getItem('thaco_na_database_files_v1');
      if (saved) userFiles = JSON.parse(saved);
    } catch {
      // ignore
    }
    return [...userFiles, ...SYSTEM_DATABASE_FILES]
      .sort((a, b) => parseVnDate(b.updatedAt) - parseVnDate(a.updatedAt))
      .slice(0, 4);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="relative pt-6 pb-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F]">
        <div className="flex items-center gap-3.5 mb-2">
          <div className="p-2.5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 shadow-2xs">
            <AppIcon name="presentation_chart" className="w-8 h-8" alt="Dashboard" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Tổng quan
            </h1>
            <p className="text-xs text-[#787774] dark:text-[#9B9A97] mt-0.5 flex items-center gap-2 flex-wrap">
              <Calendar className="w-3.5 h-3.5" /> Kỳ kế hoạch: <strong className="text-gray-700 dark:text-gray-300">{decPlan.reportTitle}</strong> • Cập nhật: <strong>{decPlan.updatedAt}</strong> • Đơn vị: <strong className="text-[#004B87] dark:text-blue-400">THACO AUTO Nghệ An</strong>
            </p>
          </div>
        </div>
      </div>

      {/* 4 SYNCED KPI METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigateTab('planning')}
          className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-[#787774] dark:text-[#9B9A97]">
            <span>Xe Du lịch (T12/2026)</span>
            <div className="p-1 rounded-md bg-blue-50 dark:bg-blue-900/30">
              <AppIcon name="growth_chart" className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold text-[#111827] dark:text-white">
              {dlTotal.thT12} <span className="text-xs font-normal text-gray-400">/ {dlTotal.khT12} xe</span>
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
              {dlPct}% KH
            </span>
          </div>
          <div className="mt-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-[#004B87] dark:bg-blue-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(dlPct, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#787774] dark:text-[#9B9A97] flex justify-between">
            <span>DT KH: <strong>{dlTotal.revenuePlan} tỷ</strong></span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dlTotal.profitPlan} tỷ</strong></span>
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('planning')}
          className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs hover:border-emerald-300 dark:hover:border-emerald-700 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-[#787774] dark:text-[#9B9A97]">
            <span>Xe Tải Bus (T12/2026)</span>
            <div className="p-1 rounded-md bg-emerald-50 dark:bg-emerald-900/30">
              <AppIcon name="target_goal" className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold text-[#111827] dark:text-white">
              {tbTotal.thT12} <span className="text-xs font-normal text-gray-400">/ {tbTotal.khT12} xe</span>
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
              {tbPct}% KH
            </span>
          </div>
          <div className="mt-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(tbPct, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#787774] dark:text-[#9B9A97] flex justify-between">
            <span>DT KH: <strong>{tbTotal.revenuePlan} tỷ</strong></span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{tbTotal.profitPlan} tỷ</strong></span>
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('planning')}
          className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs hover:border-purple-300 dark:hover:border-purple-700 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-[#787774] dark:text-[#9B9A97]">
            <span>DT DVPT Xe Du lịch</span>
            <div className="p-1 rounded-md bg-purple-50 dark:bg-purple-900/30">
              <AppIcon name="binder_archive" className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold text-[#111827] dark:text-white">
              {dvptDl.thT12.toFixed(2)} <span className="text-xs font-normal text-gray-400">/ {dvptDl.khT12} tỷ</span>
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300">
              {dvptDlPct}% KH
            </span>
          </div>
          <div className="mt-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-purple-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(dvptDlPct, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#787774] dark:text-[#9B9A97] flex justify-between">
            <span>TH T11: {dvptDl.thT11} tỷ</span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dvptDl.profitPlan} tỷ</strong></span>
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('planning')}
          className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs hover:border-amber-300 dark:hover:border-amber-700 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-[#787774] dark:text-[#9B9A97]">
            <span>DT DVPT Xe Tải Bus</span>
            <div className="p-1 rounded-md bg-amber-50 dark:bg-amber-900/30">
              <AppIcon name="compliance_shield" className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold text-[#111827] dark:text-white">
              {dvptTb.thT12.toFixed(2)} <span className="text-xs font-normal text-gray-400">/ {dvptTb.khT12} tỷ</span>
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
              {dvptTbPct}% KH
            </span>
          </div>
          <div className="mt-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(dvptTbPct, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-[#787774] dark:text-[#9B9A97] flex justify-between">
            <span>TH T11: {dvptTb.thT11} tỷ</span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dvptTb.profitPlan} tỷ</strong></span>
          </p>
        </div>
      </div>

      {/* GENERAL EVALUATION SECTION */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50/70 via-white to-slate-50/60 dark:from-[#1E2633] dark:via-[#1E1E1E] dark:to-[#22252A] border border-blue-100 dark:border-blue-900/40 shadow-xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <AppIcon name="strategy_knight" className="w-5 h-5" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-300">
              Đánh giá chung Tình hình Thực hiện ({decPlan.reportTitle})
            </h2>
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-[#004B87] dark:text-blue-300 font-medium">
            Mục tiêu Công ty T12: {decPlan.companySummary.totalSalesPlan} xe • {decPlan.companySummary.totalRevenuePlan} tỷ • LN {decPlan.companySummary.totalProfitPlan} tỷ
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/95 dark:bg-[#252525]/95 border border-gray-200/80 dark:border-[#383838] shadow-2xs space-y-2.5">
            <h3 className="text-xs font-bold text-[#004B87] dark:text-blue-300 uppercase tracking-wide">
              1. Chỉ tiêu Trọng tâm Tháng 12/2026
            </h3>
            <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#004B87] dark:bg-blue-400 mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Xe Du lịch:</strong> Kế hoạch <strong>{dlTotal.khT12} xe</strong> (Kia 175, Mazda 140, Peugeot 2, BMW 5), doanh thu thuần <strong>{dlTotal.revenuePlan} tỷ</strong>, LNTT <strong>{dlTotal.profitPlan} tỷ</strong>. Thực hiện hiện tại: <strong>{dlTotal.thT12} xe ({dlPct}%)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Xe Tải Bus:</strong> Kế hoạch <strong>{tbTotal.khT12} xe</strong> (Xe Tải 51, Xe Bus 1), doanh thu thuần <strong>{tbTotal.revenuePlan} tỷ</strong>, LNTT <strong>{tbTotal.profitPlan} tỷ</strong>. Thực hiện hiện tại: <strong>{tbTotal.thT12} xe ({tbPct}%)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0" />
                <span>
                  <strong>Dịch vụ Phụ tùng:</strong> Kế hoạch DVPT Du lịch <strong>{dvptDl.khT12} tỷ</strong> (LNTT 1,5 tỷ), DVPT Tải Bus <strong>{dvptTb.khT12} tỷ</strong> (LNTT 0,2 tỷ).
                </span>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/95 dark:bg-[#252525]/95 border border-gray-200/80 dark:border-[#383838] shadow-2xs space-y-2.5">
            <h3 className="text-xs font-bold text-[#004B87] dark:text-blue-300 uppercase tracking-wide">
              2. Tổng hợp Toàn Công ty & Nhân sự T12/2026
            </h3>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-2.5 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A]">
                <div className="text-[10px] text-gray-400">Tổng DS T12</div>
                <div className="text-sm font-bold text-[#004B87] dark:text-blue-400">{decPlan.companySummary.totalSalesPlan} xe</div>
                <div className="text-[10px] text-gray-500">T11: {decPlan.companySummary.totalSalesT11} xe</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A]">
                <div className="text-[10px] text-gray-400">Tổng DT T12</div>
                <div className="text-sm font-bold text-[#111827] dark:text-white">{decPlan.companySummary.totalRevenuePlan} tỷ</div>
                <div className="text-[10px] text-gray-500">T11: {decPlan.companySummary.totalRevenueT11} tỷ</div>
              </div>
              <div className="p-2.5 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A]">
                <div className="text-[10px] text-gray-400">Tổng LN T12</div>
                <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{decPlan.companySummary.totalProfitPlan} tỷ</div>
                <div className="text-[10px] text-gray-500">T11: {decPlan.companySummary.totalProfitT11} tỷ</div>
              </div>
            </div>
            <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
              • <strong>Nhân sự T12/2026:</strong> Hiện hữu <strong>295 NS</strong>, kế hoạch tuyển mới <strong>+3 NS</strong> (2 KTV/DVPT, 1 Hỗ trợ bán hàng) để đạt <strong>298 NS</strong> vào 31/12/2026.
            </p>
          </div>
        </div>
      </div>

      {/* BRAND SUMMARY TABLE (SYNCED WITH PLANNING VIEW) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#111827] dark:text-white flex items-center gap-2">
            <AppIcon name="data_analytics" className="w-5 h-5" />
            Tổng hợp Chỉ tiêu Kinh doanh Tháng 12/2026 theo Thương hiệu
          </h2>
          <button
            onClick={() => onNavigateTab('planning')}
            className="text-xs font-medium text-[#004B87] dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            Xem chi tiết & Nhập thực hiện tuần <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead>
                <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-[#E9E9E7] dark:border-[#333] text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                  <th className="py-3 px-4 text-left">Thương hiệu / Mảng</th>
                  <th className="py-3 px-3">TH T11/2026</th>
                  <th className="py-3 px-3 text-[#004B87] dark:text-blue-400">KH T12/2026</th>
                  <th className="py-3 px-3 text-emerald-700 dark:text-emerald-400">TH T12</th>
                  <th className="py-3 px-3">% KH</th>
                  <th className="py-3 px-3">DT thuần KH</th>
                  <th className="py-3 px-3">LNTT KH</th>
                  <th className="py-3 px-3">Hòa vốn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E9E7] dark:divide-[#2F2F2F]">
                {decPlan.vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-gray-50/70 dark:hover:bg-[#262626]">
                    <td className="py-2.5 px-4 text-left font-semibold text-gray-900 dark:text-white">{v.name}</td>
                    <td className="py-2.5 px-3 font-mono">{v.thT11} xe</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-[#004B87] dark:text-blue-400">{v.khT12} xe</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">{v.thT12} xe</td>
                    <td className="py-2.5 px-3 font-mono">{calcPct(v.thT12, v.khT12)}%</td>
                    <td className="py-2.5 px-3 font-mono">{v.revenuePlan} tỷ</td>
                    <td className={`py-2.5 px-3 font-mono font-semibold ${v.profitPlan < 0 ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                      {v.profitPlan} tỷ
                    </td>
                    <td className="py-2.5 px-3 font-mono">{v.breakEven} xe</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* TWO COLUMN SUMMARY: GOVERNANCE DOCS & DATABASE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <AppIcon name="folder_archive" className="w-4 h-4" />
              Quy trình Quy định mới nhất ({docs.length} văn bản)
            </h3>
            <button
              onClick={() => onNavigateTab('governance')}
              className="text-[11px] text-[#004B87] dark:text-blue-400 hover:underline flex items-center gap-1 font-medium"
            >
              Xem tất cả <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {latestDocs.map((item) => {
              const deptStyle = DEPT_COLORS[item.department] || { bg: '#E2E8F0', text: '#2D3748', border: '#CBD5E0' };
              return (
                <div
                  key={item.id}
                  className="p-2.5 rounded-lg bg-gray-50 dark:bg-[#282828] border border-gray-200 dark:border-[#383838] text-xs space-y-1 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded border"
                        style={{ backgroundColor: deptStyle.bg, color: deptStyle.text, borderColor: deptStyle.border }}
                      >
                        {item.department}
                      </span>
                      <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                        {item.code}
                      </span>
                      {item.effectiveDate && (
                        <span className="text-[10px] text-gray-400">• {item.effectiveDate}</span>
                      )}
                    </div>
                    {item.driveLink && (
                      <a
                        href={item.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5 flex-shrink-0"
                      >
                        Mở file <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-[11px] line-clamp-1">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <AppIcon name="binder_archive" className="w-4 h-4" />
              Kho Cơ sở dữ liệu ({SYSTEM_DATABASE_FILES.length} tệp hệ thống)
            </h3>
            <button
              onClick={() => onNavigateTab('database')}
              className="text-[11px] text-[#004B87] dark:text-blue-400 hover:underline flex items-center gap-1 font-medium"
            >
              Mở kho dữ liệu <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {latestDatabaseFiles.map((file) => (
              <div
                key={file.id}
                className="p-2.5 rounded-lg bg-gray-50 dark:bg-[#282828] border border-gray-200 dark:border-[#383838] text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">
                    {file.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300 font-semibold uppercase flex-shrink-0">
                    {file.format}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-1">
                  {file.description} • Cập nhật: {file.updatedAt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
