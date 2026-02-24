import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { 
  LayoutDashboard, 
  Home, 
  FileText, 
  User, 
  Settings, 
  LogOut, 
  Plus, 
  XCircle, 
  CheckCircle2, 
  AlertCircle,
  Users,
  BarChart3,
  Search,
  Wallet,
  PieChart,
  TrendingUp,
  MessageSquare,
  UserCheck,
  Bell,
  Bot,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { AiChatPanel } from '@/src/components/ui/AiChatPanel';

interface DashboardProps {
  role: 'BUYER' | 'SALE' | 'AGENCY' | 'DEVELOPER' | 'FINANCE';
}

export default function Dashboard({ role }: DashboardProps) {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [marketData, setMarketData] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [team, setTeam] = useState<any[]>([]);
  const [legalDocs, setLegalDocs] = useState<any[]>([]);
  const [crmLeads, setCrmLeads] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [readinessData, setReadinessData] = useState<any>(null);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [preferences, setPreferences] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loans, setLoans] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [legalVault, setLegalVault] = useState<any[]>([]);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [generalData, setGeneralData] = useState<any>(null);
  const [marketProjects, setMarketProjects] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [interactions, setInteractions] = useState<any[]>([]);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showRequirementsModal, setShowRequirementsModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [showFinancialAnalysisModal, setShowFinancialAnalysisModal] = useState(false);
  const [showLoanModal, setShowLoanModal] = useState(false);
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const authRes = await fetch('/api/auth/me');
      if (!authRes.ok) return navigate('/login');
      const authData = await authRes.json();
      setUser(authData.user);

      if (role === 'DEVELOPER') {
        const [statsRes, marketRes, projectsRes, teamRes, legalRes, crmRes, regRes] = await Promise.all([
          fetch('/api/developer/dashboard'),
          fetch('/api/developer/market/regions'),
          fetch('/api/developer/projects'),
          fetch('/api/developer/team'),
          fetch('/api/developer/legal'),
          fetch('/api/developer/crm/leads'),
          fetch('/api/developer/distribution/registrations')
        ]);
        if (statsRes.ok) setStats(await statsRes.json());
        if (marketRes.ok) setMarketData(await marketRes.json());
        if (projectsRes.ok) setProjects(await projectsRes.json());
        if (teamRes.ok) setTeam(await teamRes.json());
        if (legalRes.ok) setLegalDocs(await legalRes.json());
        if (crmRes.ok) setCrmLeads(await crmRes.json());
        if (regRes.ok) setRegistrations(await regRes.json());
      } else if (role === 'BUYER') {
        const [prefRes, recRes, loanRes, bookRes, legalRes, projectsRes] = await Promise.all([
          fetch('/api/buyer/preferences'),
          fetch('/api/buyer/recommendations'),
          fetch('/api/buyer/loans'),
          fetch('/api/buyer/bookings'),
          fetch('/api/buyer/legal-vault'),
          fetch('/api/general/projects')
        ]);
        if (prefRes.ok) setPreferences(await prefRes.json());
        if (recRes.ok) setRecommendations(await recRes.json());
        if (loanRes.ok) setLoans(await loanRes.json());
        if (bookRes.ok) setBookings(await bookRes.json());
        if (legalRes.ok) setLegalVault(await legalRes.json());
        if (projectsRes.ok) setProjects(await projectsRes.json());
      } else if (role === 'SALE') {
        const [statsRes, leadsRes, projectsRes, bookingsRes, marketProjectsRes] = await Promise.all([
          fetch('/api/sale/dashboard'),
          fetch('/api/sale/leads'),
          fetch('/api/sale/projects'),
          fetch('/api/sale/bookings'),
          fetch('/api/general/projects')
        ]);
        if (statsRes.ok) setStats(await statsRes.json());
        if (leadsRes.ok) setCrmLeads(await leadsRes.json());
        if (projectsRes.ok) setProjects(await projectsRes.json());
        if (bookingsRes.ok) setBookings(await bookingsRes.json());
        if (marketProjectsRes.ok) setMarketProjects(await marketProjectsRes.json());
      } else if (role === 'AGENCY') {
        const [statsRes, projectsRes, marketProjectsRes, teamRes, leadsRes, marketRes] = await Promise.all([
          fetch('/api/agency/dashboard'),
          fetch('/api/sale/projects'),
          fetch('/api/general/projects'),
          fetch('/api/agency/team'),
          fetch('/api/agency/crm/leads'),
          fetch('/api/developer/market/regions')
        ]);
        if (statsRes.ok) setStats(await statsRes.json());
        if (projectsRes.ok) setProjects(await projectsRes.json());
        if (marketProjectsRes.ok) setMarketProjects(await marketProjectsRes.json());
        if (teamRes.ok) setTeam(await teamRes.json());
        if (leadsRes.ok) setCrmLeads(await leadsRes.json());
        if (marketRes.ok) setMarketData(await marketRes.json());
      } else {
        const endpoint = role === 'FINANCE' ? '/api/general/finance/applications' : null;
        if (endpoint) {
          const res = await fetch(endpoint);
          if (res.ok) setGeneralData(await res.json());
        }
      }
    } catch (err) {
      navigate('/login');
    }
  };

  useEffect(() => {
    fetchData();

    // WebSocket for real-time notifications
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}`);

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'NEW_LEAD') {
        const { fullName, interestProject } = message.data;
        if (role === 'SALE' || role === 'AGENCY') {
          toast.success(`Lead mới: ${fullName}`, {
            description: `Quan tâm dự án: ${interestProject}`,
            action: {
              label: 'Xem ngay',
              onClick: () => {
                setActiveTab('crm');
                fetchData();
              }
            }
          });
          // Refresh data if on CRM tab
          if (activeTab === 'crm') fetchData();
        }
      }
    };

    return () => ws.close();
  }, [navigate, role]);

  const handleCreateProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    const res = await fetch('/api/developer/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setShowProjectModal(false);
      fetchData();
    }
  };

  const handleUpdateRequirements = async (projectId: string, reqs: any) => {
    const res = await fetch(`/api/developer/projects/${projectId}/requirements`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reqs),
    });

    if (res.ok) {
      fetchData();
      setShowRequirementsModal(false);
    }
  };

  const handleUpdatePreferences = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    const res = await fetch('/api/buyer/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setShowPreferencesModal(false);
      fetchData();
    }
  };

  const handleApplyLoan = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    const res = await fetch('/api/buyer/loans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setShowLoanModal(false);
      fetchData();
    }
  };

  const handleBookProject = async (projectId: string) => {
    const res = await fetch('/api/buyer/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        projectId, 
        unitId: `UNIT-${Math.floor(Math.random() * 1000)}`,
        bookingAmount: 50000000 
      }),
    });

    if (res.ok) {
      fetchData();
      setActiveTab('assets');
    }
  };

  const handleAnalyzeProject = async (projectId: string) => {
    const res = await fetch(`/api/buyer/analysis/${projectId}`);
    if (res.ok) {
      setAnalysisData(await res.json());
      setShowFinancialAnalysisModal(true);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    navigate('/login');
  };

  if (!user) return null;

  const roleLabels = {
    BUYER: 'Người mua nhà',
    SALE: 'Chuyên viên tư vấn',
    AGENCY: 'Sàn giao dịch',
    DEVELOPER: 'Chủ đầu tư',
    FINANCE: 'Đối tác tài chính',
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-8 flex items-center gap-3">
          <div className="text-2xl font-bold tracking-tighter uppercase">RAI</div>
          <div className="px-2 py-0.5 bg-slate-900 text-white text-[8px] font-bold uppercase tracking-widest rounded">Pro</div>
        </div>

        <nav className="flex-1 px-6 space-y-2">
          <div className="pb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">Menu chính</p>
            <NavItem icon={<LayoutDashboard size={18} />} label="Tổng quan" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
            {role === 'DEVELOPER' && (
              <>
                <NavItem icon={<Home size={18} />} label="Dự án của tôi" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                <NavItem icon={<BarChart3 size={18} />} label="Thị trường" active={activeTab === 'market'} onClick={() => setActiveTab('market')} />
                <NavItem icon={<Users size={18} />} label="Phân phối" active={activeTab === 'distribution'} onClick={() => setActiveTab('distribution')} />
              </>
            )}
            {role === 'BUYER' && (
              <>
                <NavItem icon={<Search size={18} />} label="Khám phá dự án" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                <NavItem icon={<Wallet size={18} />} label="Tài chính & Vay" active={activeTab === 'loans'} onClick={() => setActiveTab('loans')} />
                <NavItem icon={<PieChart size={18} />} label="Tài sản của tôi" active={activeTab === 'assets'} onClick={() => setActiveTab('assets')} />
              </>
            )}
            {role === 'SALE' && (
              <>
                <NavItem icon={<Users size={18} />} label="Khách hàng (CRM)" active={activeTab === 'crm'} onClick={() => setActiveTab('crm')} />
                <NavItem icon={<Search size={18} />} label="Khám phá dự án" active={activeTab === 'market_projects'} onClick={() => setActiveTab('market_projects')} />
                <NavItem icon={<Home size={18} />} label="Dự án phân phối" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
              </>
            )}
            {role === 'AGENCY' && (
              <>
                <NavItem icon={<Search size={18} />} label="Dự án hệ thống" active={activeTab === 'market_projects'} onClick={() => setActiveTab('market_projects')} />
                <NavItem icon={<Home size={18} />} label="Dự án phân phối" active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                <NavItem icon={<Users size={18} />} label="Đội ngũ Sale" active={activeTab === 'team'} onClick={() => setActiveTab('team')} />
                <NavItem icon={<BarChart3 size={18} />} label="Báo cáo sàn" active={activeTab === 'market'} onClick={() => setActiveTab('market')} />
              </>
            )}
            {role === 'FINANCE' && (
              <>
                <NavItem icon={<FileText size={18} />} label="Hồ sơ vay" active={activeTab === 'loans'} onClick={() => setActiveTab('loans')} />
                <NavItem icon={<BarChart3 size={18} />} label="Báo cáo tài chính" active={activeTab === 'market'} onClick={() => setActiveTab('market')} />
              </>
            )}
          </div>

          <div className="pt-4 border-t border-slate-50">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">Hệ thống</p>
            {role === 'DEVELOPER' && (
              <>
                <NavItem icon={<UserCheck size={18} />} label="CRM Khách hàng" active={activeTab === 'crm'} onClick={() => setActiveTab('crm')} />
                <NavItem icon={<FileText size={18} />} label="Hồ sơ pháp lý" active={activeTab === 'legal'} onClick={() => setActiveTab('legal')} />
                <NavItem icon={<User size={18} />} label="Quản lý đội ngũ" active={activeTab === 'team'} onClick={() => setActiveTab('team')} />
              </>
            )}
            <NavItem icon={<Settings size={18} />} label="Cài đặt" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </div>
        </nav>

        <div className="p-6 border-t border-slate-50">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-600 transition-colors group"
          >
            <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-widest">Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Dashboard</span>
            <span className="text-slate-300">/</span>
            <span className="font-medium">{roleLabels[role]}</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold">{user.fullName}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                {user.fullName.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 space-y-8 flex-1 overflow-y-auto">
          {activeTab === 'overview' && (
            <>
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold">Chào buổi sáng, {user.fullName.split(' ').pop()}!</h1>
                  <p className="text-slate-500">Đây là những gì đang diễn ra với hệ thống của bạn hôm nay.</p>
                </div>
                <div className="flex gap-3">
                  {role === 'BUYER' && (
                    <Button variant="outline" className="rounded-full" onClick={() => setShowPreferencesModal(true)}>
                      <Settings className="mr-2" size={18} /> Cài đặt AI Search
                    </Button>
                  )}
                  <Button className="rounded-full" onClick={() => {
                    if (role === 'DEVELOPER') setShowProjectModal(true);
                    if (role === 'BUYER') setActiveTab('projects');
                  }}>
                    {role === 'DEVELOPER' ? 'Đăng ký dự án mới' : (role === 'BUYER' ? 'Khám phá dự án' : 'Thêm Lead mới')}
                  </Button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                {role === 'DEVELOPER' ? (
                  stats ? (
                    <>
                      <StatCard label="Dự án đang mở" value={stats.projectsActive} trend="Hoạt động" />
                      <StatCard label="Tổng Booking" value={stats.totalBookings} trend="+12%" />
                      <StatCard label="Tỷ lệ hấp thụ" value={`${stats.absorptionAverage}%`} trend="Tốt" />
                      <StatCard label="Tổng đặt cọc" value={`${(stats.totalDeposits / 1000000).toFixed(1)}M`} trend="VNĐ" />
                    </>
                  ) : (
                    [1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-slate-200 animate-pulse rounded-2xl" />)
                  )
                ) : (role === 'SALE' || role === 'AGENCY') ? (
                  stats ? (
                    <>
                      <StatCard label={role === 'SALE' ? "Khách hàng mới" : "Tổng Sales"} value={role === 'SALE' ? stats.totalLeads : stats.totalSales} trend="+12%" />
                      <StatCard label="Giao dịch đang xử lý" value={stats.activeBookings} trend="+5%" />
                      <StatCard label={role === 'SALE' ? "Giao dịch thành công" : "Tổng Lead"} value={role === 'SALE' ? stats.closedDeals : stats.totalLeads} trend="+2" />
                      <StatCard label={role === 'SALE' ? "Hoa hồng dự kiến" : "Doanh thu sàn"} value={role === 'SALE' ? `${(stats.totalCommission / 1000000).toFixed(0)}Tr` : `${(stats.totalRevenue / 1000000000).toFixed(1)}Tỷ`} trend="+15%" />
                    </>
                  ) : (
                    [1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-slate-200 animate-pulse rounded-2xl" />)
                  )
                ) : (
                  <>
                    <StatCard label={role === 'BUYER' ? 'Dự án quan tâm' : 'Lead mới'} value="12" trend="+2" />
                    <StatCard label={role === 'BUYER' ? 'Hồ sơ vay' : 'Giao dịch'} value="03" trend="Ổn định" />
                    <StatCard label="Thông báo" value="08" trend="Mới" />
                    <StatCard label="Điểm tin cậy" value="98%" trend="Cao" />
                  </>
                )}
              </div>

              {/* Main Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  {role === 'BUYER' && (
                    <Card className="p-6 bg-gradient-to-br from-brand-600 to-indigo-700 text-white border-none">
                      <div className="flex justify-between items-start">
                        <div className="space-y-4">
                          <h3 className="text-xl font-bold">Khả năng tài chính của bạn</h3>
                          <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold">4.5 Tỷ</span>
                            <span className="text-brand-200 text-sm">Hạn mức gợi ý</span>
                          </div>
                          <p className="text-brand-100 text-sm max-w-md">
                            Dựa trên thu nhập 30tr/tháng, bạn có thể vay tối đa 3 tỷ với lãi suất ưu đãi 6.5% từ TechBank.
                          </p>
                          <Button className="bg-white text-brand-700 hover:bg-brand-50 rounded-xl">
                            Xem chi tiết lộ trình
                          </Button>
                        </div>
                        <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md">
                          <PieChart size={48} />
                        </div>
                      </div>
                    </Card>
                  )}

                  <Card className="p-0 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-bold">
                        {role === 'DEVELOPER' ? 'Nghiên cứu thị trường' : 
                         role === 'BUYER' ? 'Dự án AI gợi ý riêng cho bạn' : 
                         'Danh sách Lead tiềm năng'}
                      </h3>
                      <button className="text-sm text-brand-600 font-medium">Xem tất cả</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                      {role === 'DEVELOPER' && marketData ? (
                        marketData.map((region: any) => (
                          <div key={region.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                              <BarChart3 size={20} />
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-sm">{region.district}, {region.city}</p>
                              <p className="text-xs text-slate-500">Giá TB: {(region.averagePrice / 1000000).toFixed(1)}tr/m² • Hấp thụ: {region.absorptionRate * 100}%</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-bold text-brand-600">Điểm cầu: {region.demandScore}</p>
                              <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-50 text-brand-700 rounded-full uppercase">
                                Hot
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        role === 'BUYER' && recommendations.length > 0 ? (
                          recommendations.map((proj: any) => (
                            <div key={proj.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                              <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                                <Home size={20} />
                              </div>
                              <div className="flex-1">
                                <p className="font-bold text-sm">{proj.projectName}</p>
                                <p className="text-xs text-slate-500">{proj.location} • {proj.propertyType}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-xs font-bold text-green-600">Độ khớp: 98%</p>
                                <div className="flex gap-2 mt-1">
                                  <Button variant="ghost" size="sm" className="h-7 text-[10px] px-2" onClick={() => handleAnalyzeProject(proj.id)}>Phân tích</Button>
                                  <Button variant="outline" size="sm" className="h-7 text-[10px] px-2" onClick={() => handleBookProject(proj.id)}>Đặt cọc</Button>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          generalData ? (
                            generalData.map((item: any) => (
                              <div key={item.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                                  {role === 'BUYER' ? <FileText size={20} /> : <User size={20} />}
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-sm">
                                    {role === 'BUYER' ? `Hồ sơ vay: ${item.bankId}` : 
                                     role === 'FINANCE' ? `Hồ sơ: ${item.buyerId}` :
                                     `Khách hàng: ${item.fullName}`}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {role === 'BUYER' || role === 'FINANCE' ? `Số tiền: ${(item.amount / 1000000000).toFixed(1)} Tỷ` : `Quan tâm: ${item.interestProject}`}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs font-medium text-slate-400">Vừa xong</p>
                                  <span className={cn(
                                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                                    item.status === 'APPROVED' ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                                  )}>
                                    {item.status}
                                  </span>
                                </div>
                              </div>
                            ))
                          ) : (
                            [1, 2, 3, 4].map((i) => (
                              <div key={i} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                                  {role === 'BUYER' ? <Home size={20} /> : <User size={20} />}
                                </div>
                                <div className="flex-1">
                                  <p className="font-bold text-sm">
                                    {role === 'BUYER' ? `Dự án Alpha Riverside ${i}` : `Khách hàng: Nguyễn Văn ${i}`}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {role === 'BUYER' ? 'Quận 2 • Từ 3.2 Tỷ • Trả góp 15tr/tháng' : 'Quan tâm: Căn hộ 2PN, Quận 9'}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs font-medium text-slate-400">2 giờ trước</p>
                                  <span className={cn(
                                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                                    role === 'BUYER' ? "bg-green-50 text-green-700" : "bg-brand-50 text-brand-700"
                                  )}>
                                    {role === 'BUYER' ? 'Phù hợp 95%' : 'Mới'}
                                  </span>
                                </div>
                              </div>
                            ))
                          )
                        )
                      )}
                    </div>
                  </Card>
                </div>

                <div className="space-y-8">
                  <Card className="p-6 space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Việc cần làm</h4>
                    {[
                      role === 'DEVELOPER' ? 'Cập nhật pháp lý dự án Alpha' : 
                      role === 'BUYER' ? 'Hoàn thiện hồ sơ vay TechBank' : 
                      'Gửi báo giá cho khách hàng A',
                      role === 'DEVELOPER' ? 'Phê duyệt sàn đăng ký mới' : 'Đặt lịch xem nhà mẫu dự án A',
                      'Cập nhật báo cáo quý 1',
                    ].map((task, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-brand-200 transition-colors cursor-pointer group">
                        <div className="w-5 h-5 rounded-full border-2 border-slate-200 group-hover:border-brand-500 transition-colors" />
                        <span className="text-sm font-medium text-slate-600">{task}</span>
                      </div>
                    ))}
                  </Card>
                </div>
              </div>
            </>
          )}

          {activeTab === 'crm' && (role === 'DEVELOPER' || role === 'SALE' || role === 'AGENCY') && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">
                  {role === 'AGENCY' ? 'Quản lý Lead hệ thống' : 'Quản lý khách hàng (CRM)'}
                </h2>
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-full">Xuất báo cáo</Button>
                  <Button className="rounded-full" onClick={() => setShowAddLeadModal(true)}>
                    <Plus className="mr-2" size={18} /> Thêm khách hàng
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Tổng Lead', value: crmLeads.length, color: 'bg-blue-50 text-blue-700' },
                  { label: 'Mới', value: crmLeads.filter(l => l.status === 'NEW').length, color: 'bg-brand-50 text-brand-700' },
                  { label: 'Đang chăm sóc', value: crmLeads.filter(l => l.status === 'CONTACTED').length, color: 'bg-yellow-50 text-yellow-700' },
                  { label: 'Đã chốt', value: crmLeads.filter(l => l.status === 'CLOSED' || l.status === 'COMPLETED').length, color: 'bg-green-50 text-green-700' },
                ].map((s, i) => (
                  <Card key={i} className="p-4">
                    <p className="text-xs font-medium text-slate-500 uppercase">{s.label}</p>
                    <p className={cn("text-2xl font-bold mt-1", s.color.split(' ')[1])}>{s.value}</p>
                  </Card>
                ))}
              </div>

              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Khách hàng</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Dự án quan tâm</th>
                      {role === 'AGENCY' && <th className="p-4 text-xs font-bold text-slate-500 uppercase">Chuyên viên</th>}
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Trạng thái</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {crmLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-sm">{lead.fullName}</p>
                          <p className="text-xs text-slate-500">{lead.phone}</p>
                        </td>
                        <td className="p-4 text-sm font-medium">{lead.interestProject || lead.projectName}</td>
                        {role === 'AGENCY' && <td className="p-4 text-sm">{lead.brokerName}</td>}
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                            lead.status === 'NEW' ? "bg-blue-50 text-blue-700" : 
                            lead.status === 'CONTACTED' ? "bg-yellow-50 text-yellow-700" : "bg-green-50 text-green-700"
                          )}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm" onClick={async () => {
                            setSelectedLead(lead);
                            const endpoint = role === 'DEVELOPER' ? `/api/developer/crm/leads/${lead.id}/interactions` : `/api/sale/leads/${lead.id}/interactions`;
                            const res = await fetch(endpoint);
                            if (res.ok) setInteractions(await res.json());
                            setShowLeadModal(true);
                          }}>Chi tiết</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {activeTab === 'projects' && role === 'BUYER' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Khám phá dự án</h2>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Tìm dự án, khu vực..." 
                      className="pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project.id} className="p-0 overflow-hidden group hover:shadow-xl transition-all">
                    <div className="aspect-video bg-slate-100 relative">
                      <img 
                        src={`https://picsum.photos/seed/${project.id}/400/250`} 
                        alt={project.projectName} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold uppercase">
                        {project.propertyType}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-brand-600 transition-colors">{project.projectName}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <Home size={14} /> {project.location}
                        </p>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                        <div className="text-brand-600 font-bold">Từ 3.5 Tỷ</div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" className="rounded-full" onClick={() => handleAnalyzeProject(project.id)}>Phân tích</Button>
                          <Button variant="outline" size="sm" className="rounded-full" onClick={() => handleBookProject(project.id)}>Đặt cọc</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'market_projects' && (role === 'SALE' || role === 'AGENCY') && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Khám phá dự án mới</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {marketProjects.map((project) => {
                  const isRegistered = projects.some(p => p.id === project.id);
                  return (
                    <Card key={project.id} className="p-0 overflow-hidden group hover:shadow-xl transition-all">
                      <div className="aspect-video bg-slate-100 relative">
                        <img 
                          src={`https://picsum.photos/seed/${project.id}/400/250`} 
                          alt={project.projectName} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold uppercase">
                          {project.propertyType}
                        </div>
                      </div>
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-brand-600 transition-colors">{project.projectName}</h3>
                          <p className="text-sm text-slate-500 flex items-center gap-1">
                            <Home size={14} /> {project.location}
                          </p>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                          <div className="text-brand-600 font-bold">Hoa hồng: 3%</div>
                          <Button 
                            variant={isRegistered ? "ghost" : "outline"} 
                            size="sm" 
                            className="rounded-full"
                            disabled={isRegistered}
                            onClick={async () => {
                              const res = await fetch(`/api/sale/projects/${project.id}/register`, { method: 'POST' });
                              if (res.ok) fetchData();
                            }}
                          >
                            {isRegistered ? 'Đã đăng ký' : 'Đăng ký bán'}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (role === 'SALE' || role === 'AGENCY') && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Dự án đang phân phối</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project.id} className="p-0 overflow-hidden group hover:shadow-xl transition-all">
                    <div className="aspect-video bg-slate-100 relative">
                      <img 
                        src={`https://picsum.photos/seed/${project.id}/400/250`} 
                        alt={project.projectName} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold uppercase">
                        {project.registrationStatus === 'APPROVED' ? 'Đã duyệt' : 'Chờ duyệt'}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-brand-600 transition-colors">{project.projectName}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <Home size={14} /> {project.location}
                        </p>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                        <Button variant="ghost" size="sm" className="rounded-full">Kho hàng</Button>
                        <Button variant="outline" size="sm" className="rounded-full">Tài liệu bán hàng</Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && role === 'SALE' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Giao dịch & Đặt cọc</h2>
              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Khách hàng</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Dự án</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Mã căn</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Số tiền</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-sm">{booking.buyerName}</td>
                        <td className="p-4 text-sm">{booking.projectName}</td>
                        <td className="p-4 text-sm font-mono">{booking.unitId}</td>
                        <td className="p-4 text-sm font-bold">{(booking.bookingAmount / 1000000).toFixed(0)}Tr</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                            booking.bookingStatus === 'COMPLETED' ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                          )}>
                            {booking.bookingStatus === 'COMPLETED' ? 'ĐÃ CHỐT' : 'CHỜ THANH TOÁN'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {activeTab === 'loans' && role === 'BUYER' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Tài chính & Vay vốn</h2>
                <Button className="rounded-full" onClick={() => setShowLoanModal(true)}><Plus className="mr-2" size={18} /> Đăng ký vay mới</Button>
              </div>
              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 p-0 overflow-hidden">
                  <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold">Hồ sơ vay của tôi</h3>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Ngân hàng</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Số tiền</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Trạng thái</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Ngày gửi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {loans.map((loan) => (
                        <tr key={loan.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-bold text-sm">{loan.bankId}</td>
                          <td className="p-4 text-sm">{(loan.amount / 1000000000).toFixed(1)} Tỷ</td>
                          <td className="p-4">
                            <span className={cn(
                              "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                              loan.status === 'APPROVED' ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                            )}>
                              {loan.status === 'APPROVED' ? 'ĐÃ DUYỆT' : 'ĐANG XỬ LÝ'}
                            </span>
                          </td>
                          <td className="p-4 text-xs text-slate-500">22/02/2024</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
                <Card className="p-6 bg-brand-600 text-white space-y-6">
                  <h3 className="font-bold text-xl">AI Thẩm định nhanh</h3>
                  <p className="text-sm text-brand-100">Dựa trên thu nhập và lịch sử tín dụng, bạn có khả năng vay tối đa:</p>
                  <div className="text-4xl font-black">4.5 Tỷ</div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-brand-200">Lãi suất ưu đãi</span>
                      <span className="font-bold">6.5% / năm</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-brand-200">Thời hạn tối đa</span>
                      <span className="font-bold">35 năm</span>
                    </div>
                  </div>
                  <Button className="w-full bg-white text-brand-700 hover:bg-brand-50 rounded-xl">
                    Xem chi tiết lộ trình
                  </Button>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'assets' && role === 'BUYER' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Tài sản của tôi</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {bookings.map((booking) => (
                  <Card key={booking.id} className="p-6 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-xl">{booking.projectName}</h3>
                        <p className="text-sm text-slate-500">{booking.location}</p>
                      </div>
                      <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold uppercase">
                        {booking.bookingStatus}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Mã căn</p>
                        <p className="text-lg font-bold">{booking.unitId}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Số tiền cọc</p>
                        <p className="text-lg font-bold">{(booking.bookingAmount / 1000000).toFixed(0)} Tr</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Tiến độ thanh toán</span>
                        <span className="font-bold">15%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-600 rounded-full" style={{ width: '15%' }} />
                      </div>
                    </div>
                    <Button className="w-full rounded-xl">Xem hợp đồng & Pháp lý</Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'legal' && role === 'BUYER' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Kho pháp lý dự án</h2>
              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Dự án</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Tài liệu</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Loại</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {legalVault.map((doc) => (
                      <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-sm">{doc.projectName}</td>
                        <td className="p-4 text-sm">{doc.documentName}</td>
                        <td className="p-4">
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded-full uppercase">
                            {doc.documentType}
                          </span>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm" className="text-brand-600">Tải xuống</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {activeTab === 'projects' && role === 'DEVELOPER' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Danh mục dự án</h2>
                <Button onClick={() => setShowProjectModal(true)} className="rounded-full">
                  <Plus size={20} className="mr-2" /> Đăng ký dự án
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project.id} className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg">{project.projectName}</h3>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase",
                        project.status === 'ACTIVE' ? "bg-green-50 text-green-700" : 
                        project.status === 'READY_FOR_SALE' ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"
                      )}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                      <Home size={14} /> {project.location}
                    </p>
                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                      <Button variant="ghost" size="sm" onClick={() => {
                        setSelectedProject(project);
                        setShowRequirementsModal(true);
                      }}>
                        Điều kiện mở bán
                      </Button>
                      <Button variant="outline" size="sm">Chi tiết</Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'market' && (role === 'DEVELOPER' || role === 'AGENCY') && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Nghiên cứu thị trường</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {marketData?.map((region: any) => (
                  <Card key={region.id} className="p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold">{region.district}, {region.city}</h3>
                      <span className="px-2 py-1 bg-brand-50 text-brand-700 rounded-lg text-xs font-bold">
                        Điểm cầu: {region.demandScore}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <p className="text-slate-500 text-xs">Giá trung bình</p>
                        <p className="font-bold">{(region.averagePrice / 1000000).toFixed(1)}tr/m²</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <p className="text-slate-500 text-xs">Tỷ lệ hấp thụ</p>
                        <p className="font-bold">{region.absorptionRate * 100}%</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'distribution' && role === 'DEVELOPER' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Quản lý phân phối</h2>
                <div className="flex gap-4">
                  <select 
                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none"
                    onChange={async (e) => {
                      const pid = e.target.value;
                      if (pid) {
                        const res = await fetch(`/api/developer/distribution/readiness/${pid}`);
                        if (res.ok) setReadinessData(await res.json());
                      } else {
                        setReadinessData(null);
                      }
                    }}
                  >
                    <option value="">Chọn dự án xem tỷ lệ sẵn sàng</option>
                    {projects.map(p => <option key={p.id} value={p.id}>{p.projectName}</option>)}
                  </select>
                </div>
              </div>

              {readinessData && (
                <Card className="p-6 bg-brand-600 text-white overflow-hidden relative">
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase text-brand-100 tracking-widest">Tỷ lệ khách hàng sẵn sàng</p>
                      <h3 className="text-3xl font-bold">{readinessData.projectName}</h3>
                      <p className="text-sm text-brand-100">Dựa trên {readinessData.leadsCount} lead quan tâm / {readinessData.totalUnits} căn hộ</p>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-black mb-1">{readinessData.readinessRatio.toFixed(1)}%</div>
                      <div className="text-[10px] font-bold uppercase px-2 py-0.5 bg-white/20 rounded-full">Chỉ số sẵn sàng</div>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                </Card>
              )}

              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Đối tác</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Loại</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Dự án đăng ký</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Trạng thái</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {registrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-sm">{reg.registrantName}</p>
                          <p className="text-xs text-slate-500">{reg.registrantEmail}</p>
                        </td>
                        <td className="p-4">
                          <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 rounded-full">
                            {reg.registrantType === 'AGENCY' ? 'Sàn giao dịch' : 'Môi giới tự do'}
                          </span>
                        </td>
                        <td className="p-4 text-sm font-medium">{reg.projectName}</td>
                        <td className="p-4">
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                            reg.status === 'APPROVED' ? "bg-green-50 text-green-700" : 
                            reg.status === 'PENDING' ? "bg-yellow-50 text-yellow-700" : 
                            "bg-red-50 text-red-700"
                          )}>
                            {reg.status === 'APPROVED' ? 'ĐÃ DUYỆT' : reg.status === 'PENDING' ? 'CHỜ DUYỆT' : 'TỪ CHỐI'}
                          </span>
                        </td>
                        <td className="p-4 flex gap-2">
                          <Button variant="ghost" size="sm" onClick={async () => {
                            const res = await fetch(`/api/developer/distribution/profile/${reg.registrantType}/${reg.registrantId}`);
                            if (res.ok) {
                              setSelectedProfile({ ...await res.json(), type: reg.registrantType });
                              setShowProfileModal(true);
                            }
                          }}>Hồ sơ 360</Button>
                          {reg.status === 'PENDING' && (
                            <Button variant="outline" size="sm" onClick={async () => {
                              const res = await fetch(`/api/developer/distribution/registrations/${reg.id}/status`, {
                                method: 'PATCH',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ status: 'APPROVED' }),
                              });
                              if (res.ok) fetchData();
                            }}>Duyệt</Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}


          {activeTab === 'legal' && role === 'DEVELOPER' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Hồ sơ pháp lý dự án</h2>
                <Button onClick={() => setShowLegalModal(true)} className="rounded-full">
                  <Plus size={20} className="mr-2" /> Thêm hồ sơ
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {legalDocs.map((doc) => (
                  <Card key={doc.id} className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                      <FileText size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-sm">{doc.documentName}</p>
                      <p className="text-xs text-slate-500">Dự án: {doc.projectName} • Loại: {doc.documentType}</p>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase",
                        doc.status === 'APPROVED' ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                      )}>
                        {doc.status}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'team' && (role === 'DEVELOPER' || role === 'AGENCY') && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Quản lý đội ngũ</h2>
                <Button onClick={() => setShowTeamModal(true)} className="rounded-full">
                  <Plus size={20} className="mr-2" /> Thêm thành viên
                </Button>
              </div>
              <Card className="p-0 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Họ và tên</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Email</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">{role === 'AGENCY' ? 'Xếp hạng' : 'Bộ phận'}</th>
                      <th className="p-4 text-xs font-bold text-slate-500 uppercase">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {team.map((member) => (
                      <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-medium">{member.fullName}</td>
                        <td className="p-4 text-slate-500">{member.email}</td>
                        <td className="p-4">
                          <span className="px-2 py-1 bg-brand-50 text-brand-700 rounded-full text-[10px] font-bold uppercase">
                            {role === 'AGENCY' ? `${member.rating}/5.0` : member.department}
                          </span>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm">Phân quyền</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-8">
              <h2 className="text-2xl font-bold">Cài đặt hệ thống</h2>
              <Card className="p-8 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-bold border-b pb-2">Thông tin tài khoản</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Họ và tên" name="fullName" defaultValue={user.fullName} />
                    <Input label="Email" name="email" defaultValue={user.email} disabled />
                  </div>
                  <Input label="Số điện thoại" name="phone" placeholder="090..." />
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold border-b pb-2">Thông báo</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Thông báo qua Email</span>
                    <div className="w-10 h-5 bg-brand-600 rounded-full relative"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" /></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Thông báo đẩy (Browser)</span>
                    <div className="w-10 h-5 bg-slate-200 rounded-full relative"><div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full" /></div>
                  </div>
                </div>
                <Button className="w-full">Lưu thay đổi</Button>
              </Card>
            </div>
          )}
        </div>

        {/* Profile 360 Modal */}
        {showProfileModal && selectedProfile && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-2xl p-8 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              
              <div className="flex justify-between items-start relative z-10">
                <div className="flex gap-6 items-center">
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                    <User size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{selectedProfile.name || selectedProfile.fullName}</h3>
                    <p className="text-sm text-slate-500">
                      {selectedProfile.type === 'AGENCY' ? 'Sàn giao dịch chính thức' : `Môi giới • ${selectedProfile.agencyName || 'Tự do'}`}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map(s => (
                        <div key={s} className={cn("w-3 h-3 rounded-full", s <= Math.round(selectedProfile.rating) ? "bg-yellow-400" : "bg-slate-200")} />
                      ))}
                      <span className="text-xs font-bold ml-2">{selectedProfile.rating}/5.0</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setShowProfileModal(false)}><XCircle /></button>
              </div>

              <div className="grid grid-cols-3 gap-4 relative z-10">
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng giao dịch</p>
                  <p className="text-xl font-bold text-slate-900">{selectedProfile.totalDeals}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    {selectedProfile.type === 'AGENCY' ? 'Số lượng Agent' : 'Kinh nghiệm'}
                  </p>
                  <p className="text-xl font-bold text-slate-900">
                    {selectedProfile.type === 'AGENCY' ? selectedProfile.activeAgents : `${selectedProfile.experienceYears} năm`}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tỷ lệ chốt</p>
                  <p className="text-xl font-bold text-green-600">82%</p>
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Thế mạnh / Chuyên môn</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProfile.specialization?.split(',').map((s: string) => (
                      <span key={s} className="px-3 py-1 bg-brand-50 text-brand-700 rounded-full text-xs font-medium">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Giới thiệu</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedProfile.bio || 'Đơn vị phân phối uy tín với nhiều năm kinh nghiệm trong lĩnh vực bất động sản trung và cao cấp.'}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-4 relative z-10">
                <Button className="flex-1 rounded-full">Liên hệ trực tiếp</Button>
                <Button variant="outline" className="flex-1 rounded-full">Xem lịch sử bán hàng</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Lead Details Modal */}
        {showLeadModal && selectedLead && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold">{selectedLead.fullName}</h3>
                  <p className="text-sm text-slate-500">{selectedLead.phone} • {selectedLead.email}</p>
                </div>
                <button onClick={() => setShowLeadModal(false)}><XCircle /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold flex items-center gap-2">
                      <MessageSquare size={18} /> Lịch sử tương tác
                    </h4>
                    <div className="space-y-4">
                      {interactions.map((it) => (
                        <div key={it.id} className="p-4 bg-slate-50 rounded-xl space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-white rounded-full uppercase border border-slate-200">
                              {it.type}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(it.interactedAt).toLocaleString('vi-VN')}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700">{it.content}</p>
                        </div>
                      ))}
                      {interactions.length === 0 && (
                        <p className="text-sm text-slate-400 italic">Chưa có lịch sử tương tác.</p>
                      )}
                    </div>
                  </div>

                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const data = {
                      leadId: selectedLead.id,
                      type: formData.get('type'),
                      content: formData.get('content')
                    };
                    const endpoint = role === 'DEVELOPER' ? '/api/developer/crm/interactions' : '/api/sale/leads/interactions';
                    const res = await fetch(endpoint, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(data),
                    });
                    if (res.ok) {
                      const newIt = await res.json();
                      setInteractions([ { ...data, id: newIt.id, interactedAt: new Date().toISOString() }, ...interactions]);
                      (e.target as HTMLFormElement).reset();
                    }
                  }} className="p-6 border border-brand-100 bg-brand-50/30 rounded-2xl space-y-4">
                    <h4 className="font-bold text-sm">Thêm ghi chú / Tương tác</h4>
                    <div className="flex gap-4">
                      <select name="type" className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs outline-none">
                        <option value="CALL">Cuộc gọi</option>
                        <option value="MEETING">Gặp mặt</option>
                        <option value="EMAIL">Email</option>
                        <option value="NOTE">Ghi chú</option>
                      </select>
                    </div>
                    <textarea 
                      name="content" 
                      placeholder="Nội dung tương tác..." 
                      className="w-full p-3 rounded-xl border border-slate-200 text-sm h-24 outline-none focus:ring-2 focus:ring-brand-500/20"
                      required
                    ></textarea>
                    <Button type="submit" size="sm" className="w-full">Lưu tương tác</Button>
                  </form>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-sm">Trạng thái Lead</h4>
                    <div className="space-y-2">
                      {['NEW', 'CONTACTED', 'VISITED', 'BOOKED', 'CLOSED'].map((s) => (
                        <button 
                          key={s}
                          onClick={async () => {
                            const endpoint = role === 'DEVELOPER' ? `/api/developer/crm/leads/${selectedLead.id}/status` : `/api/sale/leads/${selectedLead.id}/status`;
                            const res = await fetch(endpoint, {
                              method: 'PATCH',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ status: s }),
                            });
                            if (res.ok) {
                              setSelectedLead({ ...selectedLead, status: s });
                              fetchData();
                            }
                          }}
                          className={cn(
                            "w-full p-3 rounded-xl text-left text-xs font-bold transition-all",
                            selectedLead.status === s 
                              ? "bg-brand-600 text-white shadow-lg shadow-brand-200" 
                              : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Dự án quan tâm</p>
                    <p className="text-sm font-bold">{selectedLead.interestProject || selectedLead.projectName}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Team Modal */}
        {showTeamModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-lg p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Thêm thành viên mới</h3>
                <button onClick={() => setShowTeamModal(false)}><XCircle /></button>
              </div>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                const res = await fetch('/api/developer/team', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data),
                });
                if (res.ok) {
                  setShowTeamModal(false);
                  fetchData();
                }
              }} className="space-y-4">
                <Input name="fullName" label="Họ và tên" required />
                <Input name="email" label="Email" type="email" required />
                <Input name="password" label="Mật khẩu tạm thời" type="password" required />
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Bộ phận</label>
                  <select name="department" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500/20">
                    <option value="SALES">Kinh doanh</option>
                    <option value="LEGAL">Pháp lý</option>
                    <option value="FINANCE">Tài chính</option>
                    <option value="MARKETING">Marketing</option>
                  </select>
                </div>
                <Button type="submit" className="w-full">Tạo tài khoản</Button>
              </form>
            </Card>
          </div>
        )}

        {/* Legal Modal */}
        {showLegalModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-lg p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Thêm hồ sơ pháp lý</h3>
                <button onClick={() => setShowLegalModal(false)}><XCircle /></button>
              </div>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                const res = await fetch('/api/developer/legal', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data),
                });
                if (res.ok) {
                  setShowLegalModal(false);
                  fetchData();
                }
              }} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Dự án</label>
                  <select name="projectId" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500/20">
                    {projects.map(p => <option key={p.id} value={p.id}>{p.projectName}</option>)}
                  </select>
                </div>
                <Input name="title" label="Tiêu đề hồ sơ" required />
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Loại hồ sơ</label>
                  <select name="category" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-brand-500/20">
                    <option value="LAND">Pháp lý đất đai</option>
                    <option value="CONSTRUCTION">Giấy phép xây dựng</option>
                    <option value="SALES">Điều kiện bán hàng</option>
                    <option value="OTHER">Khác</option>
                  </select>
                </div>
                <div className="p-8 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-2">
                  <FileText className="mx-auto text-slate-300" size={32} />
                  <p className="text-xs text-slate-500">Kéo thả hoặc click để tải lên tệp tin (PDF, JPG)</p>
                </div>
                <Button type="submit" className="w-full">Lưu hồ sơ</Button>
              </form>
            </Card>
          </div>
        )}

        {/* Buyer Preferences Modal */}
        {showPreferencesModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-md p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Cài đặt AI Search</h3>
                <button onClick={() => setShowPreferencesModal(false)}><XCircle /></button>
              </div>
              <form onSubmit={handleUpdatePreferences} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Khu vực ưu tiên</label>
                  <input name="preferredLocation" defaultValue={preferences?.preferredLocation} className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20" placeholder="VD: Quận 2, Quận 9..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Ngân sách từ (VNĐ)</label>
                    <input name="budgetMin" type="number" defaultValue={preferences?.budgetMin} className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Đến (VNĐ)</label>
                    <input name="budgetMax" type="number" defaultValue={preferences?.budgetMax} className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Loại hình</label>
                  <select name="propertyType" defaultValue={preferences?.propertyType} className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20">
                    <option value="Apartment">Căn hộ chung cư</option>
                    <option value="Villa">Biệt thự</option>
                    <option value="Townhouse">Nhà phố</option>
                  </select>
                </div>
                <Button type="submit" className="w-full rounded-xl py-6">Cập nhật & Tìm kiếm AI</Button>
              </form>
            </Card>
          </div>
        )}

        {/* Financial Analysis Modal */}
        {showFinancialAnalysisModal && analysisData && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-lg p-8 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="flex justify-between items-center relative z-10">
                <h3 className="text-xl font-bold">Phân tích tài chính AI</h3>
                <button onClick={() => setShowFinancialAnalysisModal(false)}><XCircle /></button>
              </div>
              
              <div className="space-y-6 relative z-10">
                <div className="text-center p-6 bg-brand-50 rounded-3xl border border-brand-100">
                  <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">Chỉ số sẵn sàng</p>
                  <div className="text-5xl font-black text-brand-700">{analysisData.readinessScore}%</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Giá dự kiến</p>
                    <p className="text-lg font-bold">{(analysisData.estimatedPrice / 1000000000).toFixed(1)} Tỷ</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Vốn tự có (30%)</p>
                    <p className="text-lg font-bold">{(analysisData.downPayment / 1000000000).toFixed(1)} Tỷ</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Số tiền vay</p>
                    <p className="text-lg font-bold">{(analysisData.loanAmount / 1000000000).toFixed(1)} Tỷ</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Góp hàng tháng</p>
                    <p className="text-lg font-bold text-brand-600">{(analysisData.monthlyPayment / 1000000).toFixed(1)} Tr</p>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-2xl flex gap-3">
                  <AlertCircle className="text-yellow-600 shrink-0" size={20} />
                  <p className="text-xs text-yellow-700 leading-relaxed">
                    {analysisData.advice}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 relative z-10">
                <Button className="flex-1 rounded-xl" onClick={() => {
                  setShowFinancialAnalysisModal(false);
                  setShowLoanModal(true);
                }}>Đăng ký vay ngay</Button>
                <Button variant="outline" className="flex-1 rounded-xl" onClick={() => handleBookProject(analysisData.projectId)}>Đặt cọc căn hộ</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Loan Application Modal */}
        {showLoanModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-md p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Đăng ký vay vốn</h3>
                <button onClick={() => setShowLoanModal(false)}><XCircle /></button>
              </div>
              <form onSubmit={handleApplyLoan} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Ngân hàng đối tác</label>
                  <select name="bankId" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20">
                    <option value="Vietcombank">Vietcombank</option>
                    <option value="Techcombank">Techcombank</option>
                    <option value="VPBank">VPBank</option>
                    <option value="MBBank">MBBank</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Số tiền muốn vay (VNĐ)</label>
                  <input name="amount" type="number" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-brand-500/20" placeholder="VD: 2000000000" />
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                  <p className="text-xs font-bold text-slate-400 uppercase">Quyền lợi khi vay qua RAI</p>
                  <ul className="text-xs text-slate-600 space-y-1">
                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> Lãi suất ưu đãi giảm 0.5%</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> Phê duyệt nhanh trong 24h</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-green-500" /> Miễn phí thẩm định tài sản</li>
                  </ul>
                </div>
                <Button type="submit" className="w-full rounded-xl py-6">Gửi hồ sơ vay</Button>
              </form>
            </Card>
          </div>
        )}

        {/* Project Modal */}
        {showProjectModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-lg p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Đăng ký dự án mới</h3>
                <button onClick={() => setShowProjectModal(false)}><XCircle /></button>
              </div>
              <form onSubmit={handleCreateProject} className="space-y-4">
                <Input name="projectName" label="Tên dự án" required />
                <Input name="location" label="Vị trí" required />
                <div className="grid grid-cols-2 gap-4">
                  <Input name="propertyType" label="Loại hình" placeholder="Căn hộ, Nhà phố..." />
                  <Input name="totalUnits" label="Tổng số căn" type="number" />
                </div>
                <Input name="expectedLaunchDate" label="Ngày mở bán dự kiến" type="date" />
                <Button type="submit" className="w-full">Tạo dự án</Button>
              </form>
            </Card>
          </div>
        )}

        {/* Requirements Modal */}
        {showRequirementsModal && selectedProject && (
          <RequirementsModal 
            project={selectedProject} 
            onClose={() => setShowRequirementsModal(false)}
            onUpdate={handleUpdateRequirements}
          />
        )}
      </main>

        {/* Add Lead Modal */}
        {showAddLeadModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <Card className="w-full max-w-md p-8 space-y-6 relative">
              <button onClick={() => setShowAddLeadModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <XCircle size={24} />
              </button>
              <h3 className="text-2xl font-bold">Thêm khách hàng mới</h3>
              <form className="space-y-4" onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = Object.fromEntries(formData.entries());
                const res = await fetch('/api/sale/leads', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data)
                });
                if (res.ok) {
                  setShowAddLeadModal(false);
                  fetchData();
                  toast.success('Đã thêm khách hàng thành công');
                } else {
                  toast.error('Có lỗi xảy ra khi thêm khách hàng');
                }
              }}>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Họ và tên</label>
                  <input name="fullName" required className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:border-brand-500" placeholder="Nguyễn Văn A" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Email</label>
                  <input name="email" type="email" required className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:border-brand-500" placeholder="email@example.com" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Số điện thoại</label>
                  <input name="phone" required className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:border-brand-500" placeholder="090..." />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Dự án quan tâm</label>
                  <select name="interestProject" required className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:border-brand-500">
                    <option value="">Chọn dự án</option>
                    {marketProjects.map(p => <option key={p.id} value={p.projectName}>{p.projectName}</option>)}
                  </select>
                </div>
                <Button type="submit" className="w-full rounded-xl py-6 font-bold uppercase tracking-widest text-xs">Tạo khách hàng</Button>
              </form>
            </Card>
          </div>
        )}

      {/* Floating AI Assistant */}
      <div className="fixed bottom-8 right-8 z-50">
        <AiChatPanel role={role} context={JSON.stringify({ 
          user, 
          stats, 
          marketData, 
          preferences, 
          recommendations, 
          loans, 
          bookings, 
          legalVault,
          analysisData,
          crmLeads
        })} />
      </div>
    </div>
  );
}

function StatCard({ label, value, trend }: { label: string, value: string | number, trend: string }) {
  return (
    <Card className="p-6">
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <div className="flex items-end justify-between mt-2">
        <h3 className="text-3xl font-bold">{value}</h3>
        <span className="text-xs font-bold px-2 py-1 bg-brand-50 text-brand-700 rounded-full">
          {trend}
        </span>
      </div>
    </Card>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 w-full rounded-none transition-all duration-200 group",
        active 
          ? "bg-slate-900 text-white shadow-lg shadow-slate-200" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <span className={cn("transition-transform group-hover:scale-110", active ? "text-white" : "text-slate-400 group-hover:text-slate-900")}>
        {icon}
      </span>
      <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      {active && <div className="ml-auto w-1 h-4 bg-white rounded-full" />}
    </button>
  );
}

function Input({ label, name, type = 'text', placeholder, required = false, defaultValue, disabled = false }: { label: string, name: string, type?: string, placeholder?: string, required?: boolean, defaultValue?: string, disabled?: boolean }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input 
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        disabled={disabled}
        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-sm disabled:bg-slate-50 disabled:text-slate-400"
      />
    </div>
  );
}

function RequirementsModal({ project, onClose, onUpdate }: { project: any, onClose: () => void, onUpdate: (id: string, reqs: any) => void }) {
  const [reqs, setReqs] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/developer/projects/${project.id}/requirements`)
      .then(res => res.json())
      .then(data => setReqs(data));
  }, [project.id]);

  if (!reqs) return null;

  const items = [
    { key: 'legalDocumentsUploaded', label: 'Hồ sơ pháp lý' },
    { key: 'bankGuarantee', label: 'Bảo lãnh ngân hàng' },
    { key: 'pricingTableUploaded', label: 'Bảng giá chi tiết' },
    { key: 'salesPolicyUploaded', label: 'Chính sách bán hàng' },
    { key: 'paymentScheduleUploaded', label: 'Tiến độ thanh toán' },
    { key: 'unitInventoryUploaded', label: 'Danh mục giỏ hàng' },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg p-8 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">Điều kiện mở bán: {project.projectName}</h3>
          <button onClick={onClose}><XCircle /></button>
        </div>
        
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.key} className="flex items-center justify-between p-4 rounded-xl border border-slate-100">
              <span className="font-medium">{item.label}</span>
              <button 
                onClick={() => onUpdate(project.id, { [item.key]: !reqs[item.key] })}
                className={cn(
                  "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold",
                  reqs[item.key] ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                )}
              >
                {reqs[item.key] ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                {reqs[item.key] ? 'Đã tải lên' : 'Chưa có'}
              </button>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-500 text-center">
            Dự án sẽ tự động chuyển sang trạng thái **READY_FOR_SALE** khi hoàn tất 100% điều kiện.
          </p>
        </div>
      </Card>
    </div>
  );
}
