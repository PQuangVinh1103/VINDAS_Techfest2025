import React from 'react';
import { Facebook, Mail, Phone, MapPin, Youtube } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="h-10 w-10" />
              <span className="font-display font-bold text-2xl tracking-tight">VINDAS</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              Tiên phong trong cuộc cách mạng số hóa Tài Sản Thực (RWA). 
              Giúp đầu tư trở nên dễ tiếp cận, thanh khoản cao và an toàn cho mọi người.
            </p>
          </div>

          {/* Contact Info Column */}
          <div className="col-span-1 md:col-span-4">
            <h4 className="font-bold mb-6 text-lg text-slate-100">Liên Hệ</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <span>Số 1 Phạm Văn Bạch, Hà Nội</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <span>0336931631</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <span>info@vindas.vn</span>
              </li>
            </ul>
          </div>

          {/* Social / Info Column */}
          <div className="col-span-1 md:col-span-3">
             <h4 className="font-bold mb-6 text-lg text-slate-100">Kết Nối</h4>
             <div className="flex gap-4">
                <a 
                  href="https://www.facebook.com/profile.php?id=61574938451656" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white"
                >
                    <Facebook size={20} />
                </a>
                <a 
                  href="https://www.youtube.com/@vindas_official" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 transition-colors text-white"
                >
                    <Youtube size={20} />
                </a>
             </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2025 Vindas. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  );
};