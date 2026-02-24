import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        const role = data.user.role;
        switch (role) {
          case 'BUYER': navigate('/dashboard/buyer'); break;
          case 'SALE': navigate('/dashboard/sale'); break;
          case 'AGENCY': navigate('/dashboard/agency'); break;
          case 'DEVELOPER': navigate('/dashboard/developer'); break;
          case 'FINANCE': navigate('/dashboard/finance'); break;
          default: navigate('/');
        }
      } else {
        setError(data.message || 'Đăng nhập thất bại');
      }
    } catch (err) {
      setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white font-sans">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-24 py-12 relative">
        <div className="absolute top-12 left-8 lg:left-24">
          <Link to="/" className="flex items-center gap-2 text-slate-900 hover:opacity-70 transition-opacity">
            <ArrowLeft size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Quay lại</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full mx-auto"
        >
          <div className="mb-12">
            <div className="text-3xl font-bold tracking-tighter uppercase mb-8">RAI</div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Chào mừng trở lại</h1>
            <p className="text-slate-500 text-lg">Đăng nhập để tiếp tục vận hành giao dịch bất động sản thông minh.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-6">
              <Input
                label="Email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12 text-lg"
              />
              <div className="space-y-2">
                <Input
                  label="Mật khẩu"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12 text-lg"
                />
                <div className="text-right">
                  <button type="button" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
                    Quên mật khẩu?
                  </button>
                </div>
              </div>
            </div>

            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

            <Button 
              type="submit" 
              className="w-full rounded-none h-16 font-bold uppercase tracking-widest text-xs" 
              isLoading={isLoading}
            >
              Đăng nhập ngay
            </Button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                <span className="bg-white px-4 text-slate-400">Hoặc đăng nhập với</span>
              </div>
            </div>

            <Button variant="outline" type="button" className="w-full rounded-none h-14 font-bold uppercase tracking-widest text-xs border-slate-200">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4 mr-3" />
              Google Account
            </Button>
          </form>

          <p className="mt-12 text-center text-slate-500">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-slate-900 font-bold hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right Side - Image & Branding */}
      <div className="hidden lg:flex flex-1 bg-slate-900 relative overflow-hidden">
        <img 
          src="https://picsum.photos/seed/modern-architecture/1200/1600" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        <div className="absolute bottom-24 left-24 right-24 text-white space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-widest">
              <Zap size={14} /> Nền tảng PropTech hàng đầu
            </div>
            <h2 className="text-5xl font-bold leading-tight">
              Định nghĩa lại cách thế giới mua bán nhà.
            </h2>
          </div>
          
          <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60">
                <ShieldCheck size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Bảo mật</span>
              </div>
              <p className="text-sm font-medium">Mã hóa dữ liệu cấp độ ngân hàng cho mọi giao dịch.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/60">
                <Globe size={18} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Quy mô</span>
              </div>
              <p className="text-sm font-medium">Phủ sóng 63 tỉnh thành với dữ liệu thời gian thực.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
