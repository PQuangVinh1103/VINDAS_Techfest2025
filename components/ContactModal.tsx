import React, { useState } from 'react';
import { X, Gift, Loader2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  prizeContext?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ 
  isOpen, 
  onClose, 
  title = "Nhận Thông Tin",
  prizeContext
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    
    // Lấy dữ liệu từ form
    const hoVaTen = (form.elements.namedItem("Họ và tên") as HTMLInputElement)?.value || "";
    const soDienThoai = (form.elements.namedItem("Số điện thoại") as HTMLInputElement)?.value || "";
    const email = (form.elements.namedItem("Email") as HTMLInputElement)?.value || "";

    // Tạo FormData mới để kiểm soát thứ tự cột chính xác
    const formData = new FormData();

    // 1. Dấu thời gian
    formData.append("Dấu thời gian", new Date().toLocaleString('vi-VN'));

    // 2. Họ và tên
    formData.append("Họ và tên", hoVaTen);

    // 3. Email
    formData.append("Email", email);

    // 4. Số điện thoại
    formData.append("Số điện thoại", soDienThoai);

    // 5. Phần quà (Luôn gửi để giữ cố định cột 5, nếu không có quà thì để trống)
    formData.append("Phần quà", prizeContext || "");

    try {
      // API SheetMonkey
      const response = await fetch("https://api.sheetmonkey.io/form/5mLyiVmUfxhtds7U9KwJfW", {
        method: "POST",
        body: formData,
      });

      if (response.ok || response.status === 200) {
        alert(prizeContext 
          ? `Chúc mừng! Bạn đã đăng ký nhận quà "${prizeContext}" thành công. Chúng tôi sẽ liên hệ sớm.`
          : "Đăng ký thành công! Chúng tôi sẽ gửi thông tin cho bạn sớm nhất."
        );
        onClose();
      } else {
        throw new Error(`Server responded with ${response.status}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Không thể gửi thông tin. Vui lòng kiểm tra kết nối mạng hoặc tắt trình chặn quảng cáo (AdBlock) và thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={isSubmitting ? undefined : onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 border border-slate-200 dark:border-slate-700">
        
        {/* Header Background */}
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/10 to-secondary/10 z-0"></div>

        <div className="relative p-8 z-10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white leading-tight">
              {title}
            </h3>
            <button 
              onClick={onClose}
              disabled={isSubmitting}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 disabled:opacity-50"
            >
              <X size={24} />
            </button>
          </div>

          {prizeContext && (
             <div className="mb-8 p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-primary/20 rounded-2xl text-center relative overflow-hidden shadow-inner group">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-secondary/20 rounded-full blur-2xl group-hover:bg-secondary/30 transition-all"></div>
                
                <div className="flex justify-center mb-3">
                    <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg text-white">
                        <Gift size={24} />
                    </div>
                </div>
                
                <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
                    Phần quà may mắn của bạn
                </p>
                <p className="text-2xl md:text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary leading-tight py-1">
                  {prizeContext}
                </p>
             </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-1">
                Họ và tên
              </label>
              <input 
                type="text" 
                name="Họ và tên"
                required
                disabled={isSubmitting}
                className="w-full px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-70"
                placeholder="Nguyễn Văn A"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-1">
                Số điện thoại
              </label>
              <input 
                type="tel" 
                name="Số điện thoại"
                required
                disabled={isSubmitting}
                className="w-full px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-70"
                placeholder="0912 345 678"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-1">
                Email
              </label>
              <input 
                type="email" 
                name="Email"
                required
                disabled={isSubmitting}
                className="w-full px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all disabled:opacity-70"
                placeholder="example@gmail.com"
              />
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold py-4 rounded-xl mt-6 shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Đang Gửi...
                </>
              ) : (
                prizeContext ? "Nhận Quà Ngay" : "Gửi thông tin cho tôi"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};