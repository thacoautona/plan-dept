import React from 'react';
import {
  Search,
  Plus,
  Download,
  ChevronRight,
  LogIn,
  ShieldCheck
} from 'lucide-react';
import { ActiveTab } from './Sidebar';
import { AuthUser } from '../config/authConfig';

interface HeaderProps {
  activeTab: ActiveTab;
  onOpenSearch: () => void;
  onOpenCreateModal: () => void;
  onExportReport: () => void;
  authUser?: AuthUser | null;
  onOpenAuthPreview?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onOpenSearch,
  onOpenCreateModal,
  onExportReport,
  authUser,
  onOpenAuthPreview
}) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'orientation2027':
        return 'Định hướng điều hành năm 2027';
      case 'dashboard':
        return 'Tổng quan';
      case 'planning':
        return 'Quản trị Kế hoạch & Tiến độ Mục tiêu';
      case 'database':
        return 'Cơ sở dữ liệu & Kho tài liệu';
      case 'governance':
        return 'Hệ thống Quy trình Quy định';
      case 'org':
        return 'Cấu trúc & Chức năng nhiệm vụ';
      default:
        return 'Không gian làm việc';
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-2.5 bg-[#004B87] dark:bg-[#0C2744] text-white border-b border-[#003A69] dark:border-[#1B3A5C] shadow-sm">
      {/* Left Brand Identity & Breadcrumb */}
      <div className="flex items-center space-x-3 min-w-0">
        <div className="flex items-center space-x-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center p-1 shadow-xs">
            <img
              src="./increase.png"
              alt="THACO AUTO Nghệ An"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm tracking-wide text-white">
              THACO AUTO NGHỆ AN
            </div>
            <div className="text-[10px] text-blue-100/90 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-300" />
              <span>Nghiệp vụ Kế hoạch</span>
            </div>
          </div>
        </div>

        <ChevronRight className="w-4 h-4 text-blue-200/70 hidden md:block flex-shrink-0" />
        <span className="hidden md:inline-block font-semibold text-xs text-white/95 truncate max-w-[260px] lg:max-w-md">
          {getTabTitle()}
        </span>
      </div>

      {/* Right Action Bar */}
      <div className="flex items-center space-x-2">
        {/* Search Bar / Quick Command Trigger */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-white/15 hover:bg-white/25 text-white transition-all border border-white/20"
        >
          <Search className="w-3.5 h-3.5 text-white" />
          <span className="hidden sm:inline">Tìm kiếm nhanh...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white/20 text-white rounded border border-white/30">
            Ctrl K
          </kbd>
        </button>

        {/* Export Data */}
        <button
          onClick={onExportReport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/95 hover:text-white hover:bg-white/15 transition-colors border border-transparent hover:border-white/20"
          title="Xuất báo cáo tổng hợp"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Xuất báo cáo</span>
        </button>

        {/* Auth / Login Button */}
        {onOpenAuthPreview && (
          <button
            onClick={onOpenAuthPreview}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/15 hover:bg-white/25 text-white transition-colors border border-white/25"
            title="Đăng nhập hệ thống"
          >
            <LogIn className="w-3.5 h-3.5 text-white" />
            <span className="hidden lg:inline">
              {authUser ? authUser.name : 'Đăng nhập'}
            </span>
          </button>
        )}

        {/* Primary Action Button */}
        <button
          onClick={onOpenCreateModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-[#004B87] bg-white hover:bg-blue-50 shadow-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Thêm mục mới</span>
        </button>
      </div>
    </header>
  );
};
