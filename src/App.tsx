import React, { useState, useEffect } from 'react';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/views/DashboardView';
import { Orientation2027View } from './components/views/Orientation2027View';
import { PlanningView } from './components/views/PlanningView';
import { DatabaseView } from './components/views/DatabaseView';
import { GovernanceView } from './components/views/GovernanceView';
import { OrgStructureView } from './components/views/OrgStructureView';
import { AuthGate } from './components/AuthGate';
import { AdminSecretModal } from './components/AdminSecretModal';
import { AiAssistantBot } from './components/AiAssistantBot';
import { AUTH_CONFIG, AuthUser, isEmailAuthorized, isAdminUser } from './config/authConfig';
import { logActivity } from './utils/activityLogger';
import { CommandPalette } from './components/CommandPalette';
import { PlanDetailModal } from './components/PlanDetailModal';
import { CreateItemModal } from './components/CreateItemModal';

import {
  mockPlanGoals,
  mockGovernanceDocs
} from './data/mockData';
import {
  INITIAL_DEC_PLAN,
  DecPlanData,
  sumDecVehicles,
  calcPct
} from './data/weeklyPlanData';
import { orgPositionsData } from './data/orgData';
import { PlanGoal, GovernanceDoc, PlanStatus } from './types';

export function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Core Data State
  const [plans, setPlans] = useState<PlanGoal[]>(mockPlanGoals);
  const [docs, setDocs] = useState<GovernanceDoc[]>(mockGovernanceDocs);
  const [decPlan, setDecPlan] = useState<DecPlanData>(() => {
    try {
      const saved = localStorage.getItem('thaco_na_dec_plan_v1');
      return saved ? JSON.parse(saved) : INITIAL_DEC_PLAN;
    } catch {
      return INITIAL_DEC_PLAN;
    }
  });

  const handleUpdateDecPlan = (updated: DecPlanData) => {
    setDecPlan(updated);
    try {
      localStorage.setItem('thaco_na_dec_plan_v1', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetDecPlan = () => {
    setDecPlan(INITIAL_DEC_PLAN);
    try {
      localStorage.removeItem('thaco_na_dec_plan_v1');
    } catch {
      // ignore
    }
  };

  // Auth State
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem('thaco_na_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const isAdmin = isAdminUser(authUser);
  const [activeTab, setActiveTab] = useState<ActiveTab>('orientation2027');
  const [isAuthPreview, setIsAuthPreview] = useState(false);
  const [isAdminSecretOpen, setIsAdminSecretOpen] = useState(false);

  const handleLogin = (user: AuthUser) => {
    setAuthUser(user);
    setIsAuthPreview(false);
    logActivity({
      userEmail: user.email,
      userName: user.name,
      method: user.method || 'google',
      action: 'login',
      detail: 'Đăng nhập hệ thống thành công'
    });
    try {
      localStorage.setItem('thaco_na_auth_user', JSON.stringify(user));
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    if (authUser) {
      logActivity({
        userEmail: authUser.email,
        userName: authUser.name,
        method: authUser.method || 'google',
        action: 'logout',
        detail: 'Đăng xuất hệ thống'
      });
    }
    setAuthUser(null);
    setIsAdminSecretOpen(false);
    try {
      localStorage.removeItem('thaco_na_auth_user');
    } catch {
      // ignore
    }
  };

  // Modals & Drawers
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedPlanForDetail, setSelectedPlanForDetail] = useState<PlanGoal | null>(null);

  // Dark Mode Sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Keyboard shortcuts: Ctrl+K (Search) & Ctrl+Shift+A (Hidden Admin Console)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        if (isAdminUser(authUser)) {
          e.preventDefault();
          setIsAdminSecretOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [authUser]);

  // Log tab changes
  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    logActivity({
      userEmail: authUser?.email || 'khach',
      userName: authUser?.name || 'Khách truy cập',
      method: authUser?.method || 'guest',
      action: 'view_tab',
      detail: `Truy cập mục: ${tab}`
    });
  };

  // Handlers
  const handleSavePlan = (updatedPlan: PlanGoal) => {
    setPlans((prev) => prev.map((p) => (p.id === updatedPlan.id ? updatedPlan : p)));
  };

  const handleUpdatePlanStatus = (planId: string, status: PlanStatus) => {
    setPlans((prev) => prev.map((p) => (p.id === planId ? { ...p, status } : p)));
  };

  const handleAddPlan = (newPlan: PlanGoal) => {
    setPlans((prev) => [newPlan, ...prev]);
  };

  const handleAddDoc = (newDoc: GovernanceDoc) => {
    setDocs((prev) => [newDoc, ...prev]);
  };

  // Export Executive Report as Markdown
  const handleExportReport = () => {
    const dl = sumDecVehicles(decPlan.vehicles, 'DL');
    const tb = sumDecVehicles(decPlan.vehicles, 'TB');
    const dvptDl = decPlan.services[0];
    const dvptTb = decPlan.services[1];

    const reportContent = `# BÁO CÁO TỔNG HỢP KẾ HOẠCH & QUẢN TRỊ ĐIỀU HÀNH
Đơn vị: THACO AUTO Nghệ An | Kỳ báo cáo: ${decPlan.reportTitle}
Người lập: Trợ lý Kế hoạch | Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}

---

## I. KẾ HOẠCH KINH DOANH THÁNG 12/2026
* **Xe Du lịch**: TH ${dl.thT12}/${dl.khT12} xe (${calcPct(dl.thT12, dl.khT12)}% KH) | DT thuần KH: ${dl.revenuePlan} tỷ | LNTT KH: ${dl.profitPlan} tỷ
* **Xe Tải Bus**: TH ${tb.thT12}/${tb.khT12} xe (${calcPct(tb.thT12, tb.khT12)}% KH) | DT thuần KH: ${tb.revenuePlan} tỷ | LNTT KH: ${tb.profitPlan} tỷ
* **DVPT Xe Du lịch**: TH ${dvptDl.thT12.toFixed(2)}/${dvptDl.khT12} tỷ đ (${calcPct(dvptDl.thT12, dvptDl.khT12)}% KH) | LNTT KH: ${dvptDl.profitPlan} tỷ đ
* **DVPT Xe Tải Bus**: TH ${dvptTb.thT12.toFixed(2)}/${dvptTb.khT12} tỷ đ (${calcPct(dvptTb.thT12, dvptTb.khT12)}% KH) | LNTT KH: ${dvptTb.profitPlan} tỷ đ

---

## II. HỆ THỐNG QUY TRÌNH QUY ĐỊNH
* Tổng số văn bản quy trình, quy định áp dụng: ${docs.length} văn bản
  - Văn bản Quản trị Khung từ VPĐH: ${docs.filter((d) => d.sourceLevel === 'VPDH').length} văn bản
  - Văn bản Ban hành nội bộ THACO AUTO Nghệ An: ${docs.filter((d) => d.sourceLevel === 'NOI_BO').length} văn bản (từ 10 bộ phận nghiệp vụ)
`;

    const blob = new Blob([reportContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Bao_Cao_Quan_Tri_Ke_Hoach_Thang_11_2026.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isLockedOut = AUTH_CONFIG.REQUIRE_AUTH && (!authUser || !isEmailAuthorized(authUser));

  if (isLockedOut || isAuthPreview) {
    return (
      <AuthGate
        user={authUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        isPreviewMode={!isLockedOut && isAuthPreview}
        onExitPreview={() => setIsAuthPreview(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-[#FBFBFA] dark:bg-[#191919] text-[#37352F] dark:text-[#E3E2E0]">
      {/* Full-width THACO Blue Header Bar */}
      <Header
        activeTab={activeTab}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        onExportReport={handleExportReport}
        authUser={authUser}
        onOpenAuthPreview={() => setIsAuthPreview(true)}
      />

      {/* Body: Sidebar + Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleSelectTab}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isAdmin={isAdmin}
          stats={{
            plansCount: decPlan.vehicles.length + decPlan.services.length,
            docsCount: docs.length
          }}
        />

        {/* Dynamic Content Views with Notion-style inner padding & max-width */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-4 max-w-7xl mx-auto w-full">
          {activeTab === 'orientation2027' && <Orientation2027View />}

          {activeTab === 'dashboard' && (
            <DashboardView
              decPlan={decPlan}
              docs={docs}
              onNavigateTab={handleSelectTab}
            />
          )}

          {activeTab === 'planning' && (
            <PlanningView
              report={decPlan}
              onUpdateReport={handleUpdateDecPlan}
              onResetReport={handleResetDecPlan}
              isAdmin={isAdmin}
            />
          )}

          {activeTab === 'database' && <DatabaseView isAdmin={isAdminUser(authUser)} />}

          {activeTab === 'governance' && (
            <GovernanceView
              docs={docs}
              onOpenCreateDoc={() => setIsCreateModalOpen(true)}
            />
          )}

          {activeTab === 'org' && (
            <OrgStructureView />
          )}
        </main>
      </div>

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        plans={isAdmin ? plans : []}
        docs={docs}
        positions={orgPositionsData}
        onSelectTab={handleSelectTab}
        onSelectItem={(type, item) => {
          if (type === 'plan') setSelectedPlanForDetail(item);
        }}
      />

      {/* Plan Detail & Advisory Modal */}
      <PlanDetailModal
        plan={selectedPlanForDetail}
        onClose={() => setSelectedPlanForDetail(null)}
        onSave={handleSavePlan}
      />

      {/* Create Item Modal */}
      <CreateItemModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onAddPlan={handleAddPlan}
        onAddDoc={handleAddDoc}
      />

      {/* Hidden Admin Audit & Account Modal (Only accessible by Admin via Ctrl+Shift+A) */}
      {isAdminUser(authUser) && (
        <AdminSecretModal
          isOpen={isAdminSecretOpen}
          onClose={() => setIsAdminSecretOpen(false)}
        />
      )}

      {/* AI Assistant Bot */}
      <AiAssistantBot authUser={authUser} />
    </div>
  );
}

export default App;
