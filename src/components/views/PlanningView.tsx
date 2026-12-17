import React, { useState } from 'react';
import {
  LayoutGrid,
  Table2,
  Edit3,
  Check,
  RotateCcw,
  Car,
  Truck,
  Wrench,
  Calendar,
  Users
} from 'lucide-react';
import {
  DecPlanData,
  sumDecVehicles,
  calcPct
} from '../../data/weeklyPlanData';
import { AppIcon } from '../AppIcon';

interface PlanningViewProps {
  report: DecPlanData;
  onUpdateReport: (updated: DecPlanData) => void;
  onResetReport: () => void;
  isAdmin: boolean;
}

type SegmentFilter = 'ALL' | 'DL' | 'TB' | 'DVPT' | 'HR';
type PlanViewMode = 'visual' | 'table';

export const PlanningView: React.FC<PlanningViewProps> = ({
  report,
  onUpdateReport,
  onResetReport,
  isAdmin
}) => {
  const [viewMode, setViewMode] = useState<PlanViewMode>('visual');
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('ALL');
  const [isEditing, setIsEditing] = useState(false);

  const dlTotal = sumDecVehicles(report.vehicles, 'DL');
  const tbTotal = sumDecVehicles(report.vehicles, 'TB');
  const dvptDl = report.services[0];
  const dvptTb = report.services[1];

  const handleVehicleActualChange = (id: string, val: string) => {
    const num = Math.max(0, Number(val) || 0);
    onUpdateReport({
      ...report,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      vehicles: report.vehicles.map((v) => (v.id === id ? { ...v, thT12: num } : v))
    });
  };

  const handleServiceActualChange = (id: string, val: string) => {
    const num = Math.max(0, Number(val) || 0);
    onUpdateReport({
      ...report,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      services: report.services.map((s) => (s.id === id ? { ...s, thT12: num } : s))
    });
  };

  const dlVehicles = report.vehicles.filter((v) => v.segment === 'DL');
  const tbVehicles = report.vehicles.filter((v) => v.segment === 'TB');

  const totalHrCurrent = report.hrPlan.reduce((s, r) => s + r.current, 0);
  const totalHrRecruit = report.hrPlan.reduce((s, r) => s + r.recruitT12, 0);
  const totalHrProjected = report.hrPlan.reduce((s, r) => s + r.projectedEndDec, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-10">
      {/* Page Header */}
      <div className="pt-6 pb-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
            <AppIcon name="target_goal" className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Quản trị Kế hoạch — Tháng 12/2026
            </h1>
            <p className="text-xs text-[#787774] dark:text-[#9B9A97] mt-0.5 flex items-center gap-2 flex-wrap">
              <Calendar className="w-3.5 h-3.5" />
              {isEditing ? (
                <input
                  type="text"
                  value={report.reportTitle}
                  onChange={(e) => onUpdateReport({ ...report, reportTitle: e.target.value })}
                  className="px-2 py-0.5 rounded bg-white dark:bg-[#2A2A2A] border border-blue-300 text-gray-800 dark:text-white text-xs font-semibold"
                />
              ) : (
                <strong className="text-gray-700 dark:text-gray-200">{report.reportTitle}</strong>
              )}
              <span>• Cập nhật: {report.updatedAt} • Đồng bộ trực tiếp với Tổng quan</span>
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-[#F7F6F3] dark:bg-[#2A2A2A] p-0.5 border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setViewMode('visual')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'visual'
                  ? 'bg-white dark:bg-[#191919] text-[#004B87] dark:text-blue-400 shadow-2xs'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Trực quan
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-[#191919] text-[#004B87] dark:text-blue-400 shadow-2xs'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              Bảng Chi tiết Tài chính
            </button>
          </div>

          {isAdmin && (
            <>
              <button
                onClick={() => {
                  setIsEditing(!isEditing);
                  if (!isEditing) setViewMode('table');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isEditing
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-[#004B87] hover:bg-[#003A69] text-white'
                }`}
              >
                {isEditing ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Hoàn tất nhập liệu
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5" /> Nhập thực hiện tuần T12
                  </>
                )}
              </button>

              {isEditing && (
                <button
                  onClick={onResetReport}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  title="Khôi phục số liệu gốc T12/2026"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Khôi phục
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Xe Du lịch */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="font-semibold">Xe Du lịch (T12/2026)</span>
            <Car className="w-4 h-4 text-[#004B87] dark:text-blue-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold text-[#111827] dark:text-white">
              {dlTotal.thT12} <span className="text-xs font-normal text-gray-400">/ {dlTotal.khT12} xe</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#004B87] dark:text-blue-300">
              {calcPct(dlTotal.thT12, dlTotal.khT12)}% KH
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-[#004B87] dark:bg-blue-500 h-1.5 rounded-full"
              style={{ width: `${Math.min(calcPct(dlTotal.thT12, dlTotal.khT12), 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
            <span>DT KH: <strong>{dlTotal.revenuePlan} tỷ</strong></span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dlTotal.profitPlan} tỷ</strong></span>
          </div>
        </div>

        {/* Xe Tải Bus */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="font-semibold">Xe Tải Bus (T12/2026)</span>
            <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold text-[#111827] dark:text-white">
              {tbTotal.thT12} <span className="text-xs font-normal text-gray-400">/ {tbTotal.khT12} xe</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
              {calcPct(tbTotal.thT12, tbTotal.khT12)}% KH
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-1.5 rounded-full"
              style={{ width: `${Math.min(calcPct(tbTotal.thT12, tbTotal.khT12), 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
            <span>DT KH: <strong>{tbTotal.revenuePlan} tỷ</strong></span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{tbTotal.profitPlan} tỷ</strong></span>
          </div>
        </div>

        {/* DVPT Xe Du lịch */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="font-semibold">DVPT Xe Du lịch (T12/2026)</span>
            <Wrench className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold text-[#111827] dark:text-white">
              {dvptDl.thT12.toFixed(2)} <span className="text-xs font-normal text-gray-400">/ {dvptDl.khT12} tỷ</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300">
              {calcPct(dvptDl.thT12, dvptDl.khT12)}% KH
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-purple-600 h-1.5 rounded-full"
              style={{ width: `${Math.min(calcPct(dvptDl.thT12, dvptDl.khT12), 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
            <span>Hòa vốn: {dvptDl.breakEven} tỷ</span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dvptDl.profitPlan} tỷ</strong></span>
          </div>
        </div>

        {/* DVPT Xe Tải Bus */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span className="font-semibold">DVPT Xe Tải Bus (T12/2026)</span>
            <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold text-[#111827] dark:text-white">
              {dvptTb.thT12.toFixed(2)} <span className="text-xs font-normal text-gray-400">/ {dvptTb.khT12} tỷ</span>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
              {calcPct(dvptTb.thT12, dvptTb.khT12)}% KH
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-amber-500 h-1.5 rounded-full"
              style={{ width: `${Math.min(calcPct(dvptTb.thT12, dvptTb.khT12), 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
            <span>Hòa vốn: {dvptTb.breakEven} tỷ</span>
            <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{dvptTb.profitPlan} tỷ</strong></span>
          </div>
        </div>
      </div>

      {/* Segment Filter */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {[
          { id: 'ALL' as SegmentFilter, label: 'Tất cả mảng' },
          { id: 'DL' as SegmentFilter, label: 'Xe Du lịch (4)' },
          { id: 'TB' as SegmentFilter, label: 'Xe Tải Bus (2)' },
          { id: 'DVPT' as SegmentFilter, label: 'Dịch vụ Phụ tùng (2)' },
          { id: 'HR' as SegmentFilter, label: 'Nhân sự T12/2026' }
        ].map((seg) => (
          <button
            key={seg.id}
            onClick={() => setSegmentFilter(seg.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              segmentFilter === seg.id
                ? 'bg-[#004B87] text-white border-[#004B87]'
                : 'bg-white dark:bg-[#202020] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-gray-300'
            }`}
          >
            {seg.label}
          </button>
        ))}
      </div>

      {/* VIEW MODE 1: VISUAL CARDS */}
      {viewMode === 'visual' && (
        <div className="space-y-6">
          {(segmentFilter === 'ALL' || segmentFilter === 'DL') && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#004B87] dark:text-blue-400">
                1. Kế hoạch Kinh doanh Xe Du lịch — Tháng 12/2026
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {dlVehicles.map((v) => {
                  const pct = calcPct(v.thT12, v.khT12);
                  return (
                    <div
                      key={v.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111827] dark:text-white">{v.name}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#004B87] dark:bg-blue-950/40 dark:text-blue-300">
                          {pct}% KH
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center py-2 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] text-xs">
                        <div>
                          <div className="text-[10px] text-gray-400">TH T11</div>
                          <div className="font-bold text-gray-700 dark:text-gray-200">{v.thT11}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">KH T12</div>
                          <div className="font-bold text-[#004B87] dark:text-blue-400">{v.khT12}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">TH T12</div>
                          <div className="font-bold text-emerald-600 dark:text-emerald-400">{v.thT12}</div>
                        </div>
                      </div>

                      <div className="space-y-1 text-[11px] text-gray-600 dark:text-gray-300">
                        <div className="flex justify-between">
                          <span>Doanh thu thuần KH:</span>
                          <strong className="font-mono">{v.revenuePlan} tỷ</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>LNTT KH:</span>
                          <strong className={`font-mono ${v.profitPlan < 0 ? 'text-rose-600' : 'text-emerald-600 dark:text-emerald-400'}`}>
                            {v.profitPlan} tỷ
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Điểm hòa vốn:</span>
                          <strong className="font-mono">{v.breakEven} xe</strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(segmentFilter === 'ALL' || segmentFilter === 'TB') && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                2. Kế hoạch Kinh doanh Xe Tải Bus — Tháng 12/2026
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tbVehicles.map((v) => {
                  const pct = calcPct(v.thT12, v.khT12);
                  return (
                    <div
                      key={v.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111827] dark:text-white">{v.name}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                          {pct}% KH
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-2 text-center py-2 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] text-xs">
                        <div>
                          <div className="text-[10px] text-gray-400">TH T10</div>
                          <div className="font-bold text-gray-700 dark:text-gray-200">{v.thT10}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">TH T11</div>
                          <div className="font-bold text-gray-700 dark:text-gray-200">{v.thT11}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">KH T12</div>
                          <div className="font-bold text-emerald-700 dark:text-emerald-400">{v.khT12}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">TH T12</div>
                          <div className="font-bold text-[#004B87] dark:text-blue-400">{v.thT12}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-gray-600 dark:text-gray-300">
                        <span>DT thuần KH: <strong>{v.revenuePlan} tỷ</strong></span>
                        <span>LNTT KH: <strong>{v.profitPlan} tỷ</strong></span>
                        <span>Hòa vốn: <strong>{v.breakEven} xe</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(segmentFilter === 'ALL' || segmentFilter === 'DVPT') && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                3. Kế hoạch Dịch vụ Phụ tùng (tỷ đồng) — Tháng 12/2026
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.services.map((srv) => {
                  const pct = calcPct(srv.thT12, srv.khT12);
                  return (
                    <div
                      key={srv.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111827] dark:text-white">{srv.name}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300">
                          {pct}% KH
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center py-2 rounded-xl bg-[#F7F6F3] dark:bg-[#262626] text-xs">
                        <div>
                          <div className="text-[10px] text-gray-400">TH T11</div>
                          <div className="font-bold text-gray-700 dark:text-gray-200">{srv.thT11} tỷ</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">KH T12</div>
                          <div className="font-bold text-purple-700 dark:text-purple-400">{srv.khT12} tỷ</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400">TH T12</div>
                          <div className="font-bold text-[#004B87] dark:text-blue-400">{srv.thT12} tỷ</div>
                        </div>
                      </div>
                      <div className="space-y-1 text-[11px]">
                        {srv.breakdown.map((b, i) => (
                          <div key={i} className="flex justify-between text-gray-600 dark:text-gray-300">
                            <span>• {b.label}</span>
                            <span className="font-mono font-semibold">{b.khT12} tỷ</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex justify-between text-[11px] text-gray-500">
                        <span>DTHH KH: <strong>{srv.commissionPlan} tỷ</strong></span>
                        <span>LNTT KH: <strong className="text-emerald-600 dark:text-emerald-400">{srv.profitPlan} tỷ</strong></span>
                        <span>Hòa vốn: <strong>{srv.breakEven} tỷ</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(segmentFilter === 'ALL' || segmentFilter === 'HR') && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#004B87] dark:text-blue-400" />
                4. Kế hoạch Nhân sự Tháng 12/2026
              </h2>
              <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-500 uppercase">
                      <th className="py-2.5 px-4">Bộ phận</th>
                      <th className="py-2.5 px-3 text-center">NS hiện hữu</th>
                      <th className="py-2.5 px-3 text-center">Tuyển T12/2026</th>
                      <th className="py-2.5 px-3 text-center">Dự kiến 31/12/2026</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {report.hrPlan.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-4 font-medium text-gray-800 dark:text-gray-200">{row.group}</td>
                        <td className="py-2.5 px-3 text-center font-mono">{row.current}</td>
                        <td className="py-2.5 px-3 text-center font-mono text-[#004B87] dark:text-blue-400 font-semibold">
                          +{row.recruitT12}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold">{row.projectedEndDec}</td>
                      </tr>
                    ))}
                    <tr className="bg-blue-50/50 dark:bg-blue-950/30 font-bold">
                      <td className="py-2.5 px-4">TỔNG TOÀN CÔNG TY</td>
                      <td className="py-2.5 px-3 text-center font-mono">{totalHrCurrent}</td>
                      <td className="py-2.5 px-3 text-center font-mono text-[#004B87] dark:text-blue-400">+{totalHrRecruit}</td>
                      <td className="py-2.5 px-3 text-center font-mono">{totalHrProjected}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW MODE 2: DETAILED FINANCIAL & EXECUTION TABLE */}
      {viewMode === 'table' && (
        <div className="space-y-6">
          {(segmentFilter === 'ALL' || segmentFilter === 'DL' || segmentFilter === 'TB') && (
            <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
              <div className="px-4 py-2.5 bg-[#FFFCD5]/70 dark:bg-[#2A2818] border-b border-[#E9E9E7] dark:border-[#333] flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827] dark:text-white">
                  KẾ HOẠCH KINH DOANH XE THÁNG 12/2026 (Đvt: xe / tỷ đồng)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center border-collapse">
                  <thead>
                    <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                      <th className="py-2.5 px-3 text-left">Thương hiệu / Mảng</th>
                      <th className="py-2.5 px-2">TH T10</th>
                      <th className="py-2.5 px-2">TH T11</th>
                      <th className="py-2.5 px-2 text-[#004B87] dark:text-blue-400">KH T12</th>
                      <th className="py-2.5 px-2 text-emerald-700 dark:text-emerald-400">TH T12 (Tuần)</th>
                      <th className="py-2.5 px-2">% KH</th>
                      <th className="py-2.5 px-2">DT thuần KH</th>
                      <th className="py-2.5 px-2">DTHHCL KH</th>
                      <th className="py-2.5 px-2">CPHĐ KH</th>
                      <th className="py-2.5 px-2">LNTT KH</th>
                      <th className="py-2.5 px-2">Hòa vốn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {report.vehicles
                      .filter((v) => segmentFilter === 'ALL' || v.segment === segmentFilter)
                      .map((v) => (
                        <tr key={v.id} className="hover:bg-gray-50/70 dark:hover:bg-[#262626]">
                          <td className="py-2 px-3 text-left font-bold text-gray-900 dark:text-white">
                            {v.name}
                          </td>
                          <td className="py-2 px-2 font-mono">{v.thT10}</td>
                          <td className="py-2 px-2 font-mono">{v.thT11}</td>
                          <td className="py-2 px-2 font-mono font-bold text-[#004B87] dark:text-blue-400">
                            {v.khT12}
                          </td>
                          <td className="py-1.5 px-2 font-mono">
                            {isEditing ? (
                              <input
                                type="number"
                                value={v.thT12}
                                onChange={(e) => handleVehicleActualChange(v.id, e.target.value)}
                                className="w-16 text-center px-1 py-0.5 rounded bg-emerald-50/60 dark:bg-[#2A2A2A] border border-emerald-300 dark:border-gray-600 font-bold"
                              />
                            ) : (
                              <strong className="text-emerald-700 dark:text-emerald-400">{v.thT12}</strong>
                            )}
                          </td>
                          <td className="py-2 px-2 font-semibold">{calcPct(v.thT12, v.khT12)}%</td>
                          <td className="py-2 px-2 font-mono">{v.revenuePlan}</td>
                          <td className="py-2 px-2 font-mono">{v.commissionNetPlan}</td>
                          <td className="py-2 px-2 font-mono">{v.operatingCostPlan}</td>
                          <td className={`py-2 px-2 font-mono font-bold ${v.profitPlan < 0 ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                            {v.profitPlan}
                          </td>
                          <td className="py-2 px-2 font-mono">{v.breakEven} xe</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(segmentFilter === 'ALL' || segmentFilter === 'DVPT') && (
            <div className="bg-white dark:bg-[#202020] rounded-xl border border-[#E9E9E7] dark:border-[#2F2F2F] overflow-hidden shadow-2xs">
              <div className="px-4 py-2.5 bg-[#FFFCD5]/70 dark:bg-[#2A2818] border-b border-[#E9E9E7] dark:border-[#333]">
                <span className="text-xs font-bold text-[#111827] dark:text-white">
                  KẾ HOẠCH DỊCH VỤ PHỤ TÙNG THÁNG 12/2026 (Đvt: tỷ đồng)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center border-collapse">
                  <thead>
                    <tr className="bg-[#F7F6F3] dark:bg-[#252525] border-b border-gray-200 dark:border-gray-700 text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                      <th className="py-2.5 px-3 text-left">Mảng dịch vụ</th>
                      <th className="py-2.5 px-2">TH T10</th>
                      <th className="py-2.5 px-2">TH T11</th>
                      <th className="py-2.5 px-2 text-purple-700 dark:text-purple-400">KH T12</th>
                      <th className="py-2.5 px-2 text-emerald-700 dark:text-emerald-400">TH T12 (Tuần)</th>
                      <th className="py-2.5 px-2">% KH</th>
                      <th className="py-2.5 px-2">DTHH KH</th>
                      <th className="py-2.5 px-2">CPHĐ KH</th>
                      <th className="py-2.5 px-2">LNTT KH</th>
                      <th className="py-2.5 px-2">DT Hòa vốn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {report.services.map((s) => (
                      <tr key={s.id} className="hover:bg-gray-50/70 dark:hover:bg-[#262626]">
                        <td className="py-2.5 px-3 text-left font-bold text-gray-900 dark:text-white">{s.name}</td>
                        <td className="py-2.5 px-2 font-mono">{s.thT10}</td>
                        <td className="py-2.5 px-2 font-mono">{s.thT11}</td>
                        <td className="py-2.5 px-2 font-mono font-bold text-purple-700 dark:text-purple-400">{s.khT12}</td>
                        <td className="py-1.5 px-2 font-mono">
                          {isEditing ? (
                            <input
                              type="number"
                              step="0.01"
                              value={s.thT12}
                              onChange={(e) => handleServiceActualChange(s.id, e.target.value)}
                              className="w-16 text-center px-1 py-0.5 rounded bg-emerald-50/60 dark:bg-[#2A2A2A] border border-emerald-300 dark:border-gray-600 font-bold"
                            />
                          ) : (
                            <strong className="text-emerald-700 dark:text-emerald-400">{s.thT12.toFixed(2)}</strong>
                          )}
                        </td>
                        <td className="py-2.5 px-2 font-semibold">{calcPct(s.thT12, s.khT12)}%</td>
                        <td className="py-2.5 px-2 font-mono">{s.commissionPlan}</td>
                        <td className="py-2.5 px-2 font-mono">{s.operatingCostPlan}</td>
                        <td className="py-2.5 px-2 font-mono font-bold text-emerald-700 dark:text-emerald-400">{s.profitPlan}</td>
                        <td className="py-2.5 px-2 font-mono">{s.breakEven} tỷ</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
