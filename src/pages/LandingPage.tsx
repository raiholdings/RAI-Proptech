import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Menu, X, ChevronDown, ArrowRight, MapPin, Home, Building2, Users, ShieldCheck, Globe, Star, ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { useNavigate } from 'react-router-dom';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Check session
    fetch('/api/auth/me')
      .then(res => res.ok ? res.json() : null)
      .then(data => data && setUser(data.user))
      .catch(() => setUser(null));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Mua', href: '#' },
    { name: 'Thuê', href: '#' },
    { name: 'Bán', href: '#' },
    { name: 'Dự án mới', href: '#' },
    { name: 'Chuyên viên', href: '#' },
  ];

  const handleDashboardRedirect = () => {
    if (!user) return navigate('/login');
    switch (user.role) {
      case 'BUYER': navigate('/dashboard/buyer'); break;
      case 'SALE': navigate('/dashboard/sale'); break;
      case 'AGENCY': navigate('/dashboard/agency'); break;
      case 'DEVELOPER': navigate('/dashboard/developer'); break;
      case 'FINANCE': navigate('/dashboard/finance'); break;
      default: navigate('/');
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      isScrolled ? "bg-white border-b border-slate-200 py-4 shadow-sm" : "bg-transparent py-6"
    )}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className={cn(
              "text-2xl font-bold tracking-tighter uppercase",
              isScrolled ? "text-slate-900" : "text-white"
            )}>RAI</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={cn(
                  "text-sm font-medium transition-colors hover:opacity-70",
                  isScrolled ? "text-slate-900" : "text-white"
                )}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              <button 
                onClick={handleDashboardRedirect}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-colors hover:opacity-70",
                  isScrolled ? "text-slate-900" : "text-white"
                )}
              >
                Dashboard
              </button>
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer border-2",
                  isScrolled ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-900 border-white"
                )}
                onClick={handleDashboardRedirect}
              >
                {user.fullName.charAt(0)}
              </div>
            </div>
          ) : (
            <>
              <button 
                onClick={() => navigate('/login')}
                className={cn(
                  "text-sm font-medium transition-colors hover:opacity-70",
                  isScrolled ? "text-slate-900" : "text-white"
                )}
              >
                Đăng nhập
              </button>
              <Button 
                variant={isScrolled ? "primary" : "secondary"}
                size="sm" 
                className="rounded-none px-6 font-bold uppercase tracking-widest text-xs h-10"
                onClick={() => navigate('/register')}
              >
                Bắt đầu ngay
              </Button>
            </>
          )}
        </div>

        <button 
          className={cn("lg:hidden p-2", isScrolled ? "text-slate-900" : "text-white")} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 p-8 space-y-6 shadow-2xl"
        >
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="block text-xl font-bold text-slate-900">
              {link.name}
            </a>
          ))}
          <div className="pt-6 flex flex-col gap-4">
            <Button variant="outline" className="w-full rounded-none h-14 font-bold uppercase tracking-widest text-xs" onClick={() => navigate('/login')}>Đăng nhập</Button>
            <Button className="w-full rounded-none h-14 font-bold uppercase tracking-widest text-xs" onClick={() => navigate('/login')}>Đăng ký</Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState('buy');
  const navigate = useNavigate();

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/luxury-home/1920/1080?blur=2" 
          alt="Luxury Home" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center text-white space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
            Tìm ngôi nhà mơ ước <br />cùng RAI
          </h1>
          <p className="text-xl lg:text-2xl font-light opacity-90 max-w-2xl mx-auto">
            Nền tảng bất động sản hàng đầu Việt Nam, kết nối bạn với những chuyên gia tốt nhất.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white rounded-none shadow-2xl overflow-hidden text-slate-900"
        >
          <div className="flex border-b border-slate-100">
            {['buy', 'rent', 'sell'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-all border-b-2",
                  activeTab === tab ? "border-slate-900 text-slate-900" : "border-transparent text-slate-400 hover:text-slate-600"
                )}
              >
                {tab === 'buy' ? 'Mua' : tab === 'rent' ? 'Thuê' : 'Bán'}
              </button>
            ))}
          </div>
          <div className="p-4 lg:p-6 flex flex-col lg:row items-center gap-4">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Tìm theo thành phố, quận, hoặc dự án..." 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none outline-none text-lg font-medium placeholder:text-slate-400"
              />
            </div>
            <Button 
              size="lg" 
              className="w-full lg:w-auto rounded-none px-12 h-14 font-bold uppercase tracking-widest text-xs"
              onClick={() => navigate('/login')}
            >
              Tìm kiếm
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

const ValueProp = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
              RAI đang xây dựng tương lai của bất động sản
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Bằng cách kết hợp những chuyên gia hàng đầu với công nghệ tiên tiến nhất, RAI mang đến trải nghiệm mua bán nhà thông minh, minh bạch và hiệu quả hơn bao giờ hết.
            </p>
            <div className="pt-4">
              <Button variant="outline" className="rounded-none border-slate-900 text-slate-900 px-10 h-14 font-bold uppercase tracking-widest text-xs hover:bg-slate-900 hover:text-white transition-all">
                Tìm hiểu về chúng tôi
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/modern-office/800/1000" 
              alt="Modern Real Estate" 
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-12 -left-12 bg-slate-900 text-white p-12 hidden lg:block max-w-xs">
              <p className="text-3xl font-bold mb-4">10k+</p>
              <p className="text-sm font-light opacity-80 uppercase tracking-widest">Giao dịch thành công mỗi năm qua hệ thống RAI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturedListings = () => {
  const listings = [
    { id: 1, title: 'The Metropole Thủ Thiêm', price: '15 Tỷ - 45 Tỷ', location: 'Quận 2, TP. HCM', type: 'Căn hộ cao cấp' },
    { id: 2, title: 'Vinhomes Grand Park', price: '3 Tỷ - 12 Tỷ', location: 'Quận 9, TP. HCM', type: 'Đại đô thị' },
    { id: 3, title: 'Masteri Centre Point', price: '5 Tỷ - 18 Tỷ', location: 'Quận 9, TP. HCM', type: 'Căn hộ hạng sang' },
    { id: 4, title: 'Empire City', price: '20 Tỷ - 100 Tỷ', location: 'Quận 2, TP. HCM', type: 'Căn hộ cao cấp' },
  ];

  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:row items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900">Dự án nổi bật</h2>
            <p className="text-lg text-slate-600">Khám phá những dự án bất động sản hàng đầu được tuyển chọn bởi các chuyên gia RAI.</p>
          </div>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-2 group">
            Xem tất cả dự án <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {listings.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                <img 
                  src={`https://picsum.photos/seed/project-${item.id}/600/800`} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  {item.type}
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                <p className="text-sm text-slate-500">{item.location}</p>
                <p className="text-lg font-medium text-slate-900">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AgentSection = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://picsum.photos/seed/agents/1000/800" 
              alt="RAI Agents" 
              className="w-full aspect-video lg:aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Đội ngũ chuyên gia tận tâm nhất
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Các chuyên viên của RAI không chỉ là những người môi giới, họ là những cố vấn chiến lược giúp bạn đưa ra quyết định đúng đắn nhất cho tương lai.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <p className="text-3xl font-bold">5,000+</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Chuyên viên toàn quốc</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold">4.9/5</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Đánh giá hài lòng</p>
              </div>
            </div>
            <div className="pt-4">
              <Button variant="outline" className="rounded-none border-slate-900 text-slate-900 px-10 h-14 font-bold uppercase tracking-widest text-xs hover:bg-slate-900 hover:text-white transition-all">
                Tìm chuyên viên của bạn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Neighborhoods = () => {
  const areas = [
    { name: 'Thủ Thiêm', count: '120+ Dự án', img: 'https://picsum.photos/seed/thuthiem/600/400' },
    { name: 'Phú Mỹ Hưng', count: '85+ Dự án', img: 'https://picsum.photos/seed/pmh/600/400' },
    { name: 'Thảo Điền', count: '45+ Dự án', img: 'https://picsum.photos/seed/thaodien/600/400' },
  ];

  return (
    <section className="py-32 bg-slate-900 text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-6xl font-bold">Khám phá khu vực</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Tìm hiểu sâu về các cộng đồng và phong cách sống tại những khu vực hot nhất.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div key={area.name} className="group relative aspect-[4/3] overflow-hidden cursor-pointer">
              <img 
                src={area.img} 
                alt={area.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 space-y-1">
                <h4 className="text-2xl font-bold">{area.name}</h4>
                <p className="text-sm font-medium opacity-70 uppercase tracking-widest">{area.count}</p>
              </div>
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-32 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-16 mb-32">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold tracking-tighter uppercase">RAI</span>
            </div>
            <p className="text-lg text-slate-500 max-w-sm leading-relaxed">
              RAI là nền tảng công nghệ bất động sản hàng đầu, định nghĩa lại cách thế giới mua, bán và sở hữu nhà.
            </p>
            <div className="flex gap-6">
              {/* Social Icons */}
              <div className="w-6 h-6 bg-slate-200 rounded-full" />
              <div className="w-6 h-6 bg-slate-200 rounded-full" />
              <div className="w-6 h-6 bg-slate-200 rounded-full" />
              <div className="w-6 h-6 bg-slate-200 rounded-full" />
            </div>
          </div>
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-8">Khám phá</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-900 transition-colors">Mua nhà</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Thuê nhà</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Bán nhà</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Dự án mới</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-8">Công ty</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-900 transition-colors">Về RAI</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Liên hệ</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-8">Hỗ trợ</h5>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-slate-900 transition-colors">Trung tâm trợ giúp</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Pháp lý</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-slate-900 transition-colors">Điều khoản</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-16 border-t border-slate-100 flex flex-col md:row items-center justify-between gap-8">
          <p className="text-xs text-slate-400 font-medium">© 2024 RAI Real Estate Technology. All rights reserved.</p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Facebook</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Instagram</a>
            <a href="#" className="hover:text-slate-900 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-slate-900 selection:text-white">
      <Navbar />
      <Hero />
      <ValueProp />
      <FeaturedListings />
      <AgentSection />
      <Neighborhoods />
      
      {/* Final CTA */}
      <section className="py-48 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <h2 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight">
            Sẵn sàng tìm ngôi nhà tiếp theo của bạn?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="w-full sm:w-auto rounded-none px-12 h-16 font-bold uppercase tracking-widest text-xs">
              Bắt đầu ngay
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-none border-slate-900 text-slate-900 px-12 h-16 font-bold uppercase tracking-widest text-xs">
              Liên hệ chuyên viên
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
