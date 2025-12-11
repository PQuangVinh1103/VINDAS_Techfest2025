import React from 'react';
import { Shield, Scale } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Text Content */}
        <div className="order-2 lg:order-1">
          <span className="text-primary font-bold mb-3 uppercase tracking-wider text-sm block">
            Tại Sao Chọn Chúng Tôi
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-8 leading-tight">
            An Toàn. Minh Bạch. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Hiện Đại.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 leading-relaxed">
             Vindas cam kết bảo vệ tài sản nhà đầu tư bằng công nghệ blockchain tiên tiến nhất và quy trình pháp lý minh bạch, rõ ràng.
          </p>
          
          <ul className="space-y-8">
            <li className="flex items-start gap-5 group">
              <div className="bg-primary/10 p-3.5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <Shield size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-2">
                  Bảo Chứng 100% Bởi Tài Sản Thực
                </h4>
                <p className="text-slate-500 dark:text-slate-400">
                  Mỗi token kỹ thuật số được phát hành đều tương ứng với một tài sản vật lý được lưu ký an toàn.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-5 group">
              <div className="bg-primary/10 p-3.5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <Scale size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-bold text-xl text-slate-900 dark:text-white mb-2">
                  Tuân Thủ Pháp Luật
                </h4>
                <p className="text-slate-500 dark:text-slate-400">
                  Hoạt động tuân thủ nghiêm ngặt các quy định của pháp luật Việt Nam và Quốc tế về tài sản số.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Image */}
        <div className="relative order-1 lg:order-2">
          <div className="absolute -inset-10 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-3xl animate-pulse"></div>
          <img 
            alt="Cyber Security Shield Concept" 
            className="relative rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full transform hover:scale-[1.02] transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzGqHEd7RDoUyCFvqvBNolwrtyQ-dddF0n78FTavzZLUk4k4S-PJqBSCKC2cFwfwvaIC-G2mVlUHZr7uKpbm-AxuAIFYiRW6ADLRh1l1IiVsBTUZzP7HGYQLzlIwr5UnoPvZbquqWr0UEcX0K-B_zw5PO_X-8TdKWS3aAnAXY2-TBlutN7mV2F_wxCwhFQ67dTv37sF8TfptT67Be-a6o77FU5unxfxa43m6J-2Y-dvMbS9hAaVw5pN7HBbyOqy18evxi8DiONeoI" 
          />
        </div>
      </div>
    </section>
  );
};