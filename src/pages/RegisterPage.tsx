import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Card } from '@/src/components/ui/Card';
import { motion, AnimatePresence } from 'motion/react';
import { User, Briefcase, Building2, Landmark, ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

type Role = 'BUYER' | 'SALE' | 'AGENCY' | 'DEVELOPER' | 'FINANCE';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') as Role | null;
  
  const [step, setStep] = useState(initialRole ? 2 : 1);
  const [role, setRole] = useState<Role | null>(initialRole);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    monthlyIncome: '',
    plannedTime: '',
    city: '',
    company: '',
    experience: '',
    license: '',
    saleCount: '',
    projects: '',
    bankName: '',
  });

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          fullName: formData.fullName,
          role,
          profileData: {
            phone: formData.phone,
            monthlyIncome: formData.monthlyIncome,
            plannedTime: formData.plannedTime,
            city: formData.city,
            company: formData.company,
            experience: formData.experience,
            license: formData.license,
            saleCount: formData.saleCount,
            projects: formData.projects,
            bankName: formData.bankName,
          }
        }),
      });

      const data = await res.json();
      if (res.ok) {
        switch (role) {
          case 'BUYER': navigate('/dashboard/buyer'); break;
          case 'SALE': navigate('/dashboard/sale'); break;
          case 'AGENCY': navigate('/dashboard/agency'); break;
          case 'DEVELOPER': navigate('/dashboard/developer'); break;
          case 'FINANCE': navigate('/dashboard/finance'); break;
          default: navigate('/');
        }
      } else {
        setError(data.message || 'Đăng ký thất bại');
      }
    } catch (err) {
      setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">RAI</Link>
          <div className="flex items-center gap-4">
            <div className={cn("w-8 h-1 bg-slate-100 rounded-full overflow-hidden", step >= 1 && "bg-slate-100")}>
              <div className={cn("h-full bg-slate-900 transition-all duration-500", step === 1 ? "w-1/2" : "w-full")} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Bước {step} / 2</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="max-w-2xl">
                <h1 className="text-5xl font-bold text-slate-900 mb-6">Bạn là ai trong hệ sinh thái RAI?</h1>
                <p className="text-xl text-slate-500">Chọn vai trò phù hợp để chúng tôi cung cấp bộ công cụ tối ưu nhất cho nhu cầu của bạn.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'BUYER', icon: <User />, label: 'Người mua nhà', desc: 'Tìm kiếm, phân tích tài chính và vay mua nhà thông minh.' },
                  { id: 'SALE', icon: <Briefcase />, label: 'Chuyên viên Sale', desc: 'Công cụ AI hỗ trợ bán hàng và quản lý khách hàng 24/7.' },
                  { id: 'AGENCY', icon: <Building2 />, label: 'Sàn giao dịch', desc: 'Quản lý giỏ hàng, đội ngũ sale và mạng lưới phân phối.' },
                  { id: 'DEVELOPER', icon: <Building2 />, label: 'Chủ đầu tư', desc: 'Phân tích thị trường và quản lý dự án sơ cấp toàn diện.' },
                  { id: 'FINANCE', icon: <Landmark />, label: 'Đối tác tài chính', desc: 'Số hóa quy trình thẩm định và giải ngân hồ sơ vay.' },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleRoleSelect(item.id as Role)}
                    className="group border-2 border-slate-100 p-10 cursor-pointer hover:border-slate-900 transition-all space-y-6"
                  >
                    <div className="w-12 h-12 bg-slate-50 text-slate-900 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{item.label}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="pt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      Chọn vai trò <ChevronRight size={14} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid lg:grid-cols-5 gap-16">
                <div className="lg:col-span-2 space-y-8">
                  <button onClick={() => setStep(1)} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors">
                    <ArrowLeft size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Quay lại</span>
                  </button>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold text-slate-900">Thông tin tài khoản</h2>
                    <p className="text-slate-500">Hoàn tất các thông tin cơ bản để bắt đầu sử dụng nền tảng với vai trò <span className="text-slate-900 font-bold uppercase">{role}</span>.</p>
                  </div>
                  <div className="p-6 bg-slate-50 space-y-4">
                    <div className="flex items-center gap-3 text-slate-900">
                      <CheckCircle2 size={18} className="text-slate-900" />
                      <span className="text-sm font-medium">Truy cập dữ liệu thị trường thực</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-900">
                      <CheckCircle2 size={18} className="text-slate-900" />
                      <span className="text-sm font-medium">Hỗ trợ AI Assistant 24/7</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-900">
                      <CheckCircle2 size={18} className="text-slate-900" />
                      <span className="text-sm font-medium">Bảo mật thông tin tuyệt đối</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <Input
                        label="Họ và tên"
                        placeholder="Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                        className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                      />
                      <Input
                        label="Số điện thoại"
                        placeholder="0901234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                      />
                    </div>

                    <Input
                      label="Email công việc"
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                    />

                    <Input
                      label="Mật khẩu"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                    />

                    {/* Role Specific Fields */}
                    <div className="pt-8 space-y-8">
                      {role === 'BUYER' && (
                        <div className="grid md:grid-cols-2 gap-8">
                          <Input
                            label="Thu nhập hàng tháng (VNĐ)"
                            placeholder="Ví dụ: 30,000,000"
                            value={formData.monthlyIncome}
                            onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                          <Input
                            label="Thành phố quan tâm"
                            placeholder="Hồ Chí Minh, Hà Nội..."
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                        </div>
                      )}

                      {role === 'SALE' && (
                        <div className="grid md:grid-cols-2 gap-8">
                          <Input
                            label="Công ty hiện tại"
                            placeholder="Tên sàn / công ty"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                          <Input
                            label="Kinh nghiệm (năm)"
                            type="number"
                            placeholder="Ví dụ: 3"
                            value={formData.experience}
                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                        </div>
                      )}

                      {role === 'AGENCY' && (
                        <div className="grid md:grid-cols-2 gap-8">
                          <Input
                            label="Tên sàn giao dịch"
                            placeholder="Công ty BĐS ABC"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                          <Input
                            label="Số lượng Sale"
                            type="number"
                            placeholder="Ví dụ: 50"
                            value={formData.saleCount}
                            onChange={(e) => setFormData({ ...formData, saleCount: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                        </div>
                      )}

                      {role === 'DEVELOPER' && (
                        <div className="space-y-8">
                          <Input
                            label="Tên chủ đầu tư"
                            placeholder="Tập đoàn XYZ"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                          <Input
                            label="Danh sách dự án tiêu biểu"
                            placeholder="Dự án A, Dự án B..."
                            value={formData.projects}
                            onChange={(e) => setFormData({ ...formData, projects: e.target.value })}
                            className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                          />
                        </div>
                      )}

                      {role === 'FINANCE' && (
                        <Input
                          label="Tên ngân hàng / Tổ chức"
                          placeholder="Ngân hàng ABC"
                          value={formData.bankName}
                          onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                          className="rounded-none border-x-0 border-t-0 border-b-2 border-slate-200 focus:border-slate-900 transition-all px-0 h-12"
                        />
                      )}
                    </div>

                    {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

                    <Button type="submit" className="w-full rounded-none h-16 font-bold uppercase tracking-widest text-xs" isLoading={isLoading}>
                      Hoàn tất đăng ký
                    </Button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center mt-20 text-slate-500">
          Đã có tài khoản?{' '}
          <Link to="/login" className="text-slate-900 font-bold hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}
