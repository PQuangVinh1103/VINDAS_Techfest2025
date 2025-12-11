import React from 'react';
import { ShieldCheck, TrendingUp, Leaf, Gem, GraduationCap, Rocket } from 'lucide-react';

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  tag: string;
  tagColor: string; // Tailwind class for tag background/text
  gradientColor: string; // Tailwind class for hover gradient
  iconColor: string;
  features: Array<{ icon: React.ReactNode; text: string }>;
  buttonText: string;
  buttonGradient: string;
  imageOverlay?: React.ReactNode; // New prop for custom overlays (like engraved text)
  onOpenModal: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  title, description, image, tag, tagColor, gradientColor, iconColor, features, buttonText, buttonGradient, imageOverlay, onOpenModal
}) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 h-full">
      {/* Glow Effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-b ${gradientColor} rounded-3xl opacity-40 blur group-hover:opacity-80 transition duration-500`}></div>
      
      <div className="relative h-full flex flex-col bg-card-light dark:bg-card-dark rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xl">
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
          <img 
            alt={title} 
            className="w-full h-full object-cover opacity-60 transform group-hover:scale-110 transition-transform duration-700" 
            src={image} 
          />
          
          {/* Custom Overlay for Engraved Text etc */}
          {imageOverlay && (
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                {imageOverlay}
            </div>
          )}

          <div className="absolute bottom-4 left-4 z-20">
            <span className={`${tagColor} px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm`}>
              {tag}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 flex-grow flex flex-col">
          <h3 className={`font-display font-bold text-2xl text-slate-800 dark:text-slate-100 mb-3 group-hover:${iconColor} transition-colors`}>
            {title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/50 px-3 py-1.5 rounded-full">
                {feature.icon}
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={onOpenModal}
            className={`w-full mt-auto py-4 rounded-xl font-bold text-white bg-gradient-to-r ${buttonGradient} hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 group-hover:gap-3`}
          >
            {buttonText}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProductListProps {
  onOpenModal: () => void;
}

export const ProductList: React.FC<ProductListProps> = ({ onOpenModal }) => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-sm uppercase mb-3 block">
            Cơ Hội Đầu Tư
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-slate-900 dark:text-white mb-6">
            Tài Sản Số Cao Cấp
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-transparent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProductCard 
            title="Bạc Số Hóa"
            description="Sự ổn định gặp gỡ tính thanh khoản. Sở hữu bạc vật lý được chia nhỏ và bảo chứng bởi sự minh bạch tuyệt đối của blockchain."
            // Updated image to a dark luxury background to contrast the silver
            image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop"
            // Realistic 3D CSS Silver Bar Construction
            imageOverlay={
                <div className="relative w-full h-full flex items-center justify-center perspective-[800px]">
                   {/* 3D Bar Container */}
                   <div className="relative w-48 h-28 [transform-style:preserve-3d] transition-transform duration-700 group-hover:rotate-y-12 group-hover:rotate-x-6 rotate-y-[25deg] rotate-x-[15deg] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                      
                      {/* Front Face (Main) */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5F5] via-[#D4D4D4] to-[#A3A3A3] rounded-sm flex flex-col items-center justify-center border-t border-l border-white/90 border-b border-r border-slate-500 z-20 shadow-inner">
                          {/* Inner Inset Detail */}
                          <div className="border border-slate-400/30 w-[92%] h-[88%] rounded-sm flex flex-col items-center justify-center p-2 bg-gradient-to-br from-white/10 to-slate-400/10 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.1),inset_-1px_-1px_2px_rgba(255,255,255,0.8)]">
                             
                             {/* Engraved Text Effect: Dark shadow top/left, light highlight bottom/right = Inset/Debossed */}
                             <div className="flex flex-col items-center transform translate-y-[-2px]">
                                <span className="text-2xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-400 to-slate-500 tracking-widest drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]" style={{ filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.2))' }}>FSV</span>
                                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-2" style={{ textShadow: '0.5px 0.5px 0.5px rgba(255,255,255,0.8), -0.5px -0.5px 0.5px rgba(0,0,0,0.1)' }}>TOKEN</span>
                             </div>
                             
                             <div className="w-12 h-[1px] bg-slate-400/50 my-1 shadow-[0_1px_0_rgba(255,255,255,0.5)]"></div>
                             
                             <div className="text-center">
                                <div className="text-[7px] font-bold text-slate-500 tracking-wider" style={{ textShadow: '0.5px 0.5px 0px rgba(255,255,255,0.5)' }}>FINE SILVER</div>
                                <div className="text-xl font-mono font-bold text-slate-500 leading-none mt-1" style={{ textShadow: '1px 1px 1px rgba(255,255,255,0.8), -1px -1px 1px rgba(0,0,0,0.2)' }}>999</div>
                             </div>
                          </div>
                          
                          {/* Glossy Reflection Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent z-30 pointer-events-none mix-blend-overlay opacity-80"></div>
                      </div>

                      {/* Right Face (Thickness) */}
                      <div className="absolute right-0 top-0 w-5 h-full bg-gradient-to-b from-[#B0B0B0] via-[#808080] to-[#505050] origin-right rotate-y-90 rounded-r-[2px] brightness-75"></div>
                      
                      {/* Bottom Face (Thickness) */}
                      <div className="absolute bottom-0 left-0 w-full h-5 bg-gradient-to-r from-[#606060] via-[#404040] to-[#303030] origin-bottom rotate-x-[-90] rounded-b-[2px] brightness-50"></div>
                   </div>
                </div>
            }
            tag="Token RWA"
            tagColor="bg-slate-200 text-slate-800"
            gradientColor="from-slate-300 to-slate-500"
            iconColor="text-slate-500"
            features={[
              { icon: <ShieldCheck size={16} />, text: "Đã Kiểm Toán" },
              { icon: <TrendingUp size={16} />, text: "Thanh Khoản Cao" }
            ]}
            buttonText="Đầu Tư Ngay"
            buttonGradient="from-slate-500 to-slate-700"
            onOpenModal={onOpenModal}
          />

          <ProductCard 
            title="Sâm Ngọc Linh"
            description="Đầu tư vào 'quốc bảo' Việt Nam thông qua NFT. Sự kết hợp tinh tế giữa nông nghiệp quý hiếm và quyền sở hữu kỹ thuật số."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuCVh7BJSbtVr7NWX3dqifLRnxpx24CyjTaUfLoBmYN__MPU5oDNJTfXuL12bU8SxRHE_5GRlKPEvd6ijXatsWTR9BNZZjkA5A6E_m0CHOp6DWbaO4y4xrnDYYm7UEmG4lmFtLYwt9QsLWI2_9s__nThIJ6WYoS7Wy7tKVEepmGhAb47xVfrQCac3nF3QKXs3oJ3VA_Zy-1HxAiI_uzggVyCK7puT-m9LrRZCV_4ky_7S4EkS4UX_-KI6l4SjvL2RxBrC-pEF6ZHni0"
            tag="NFT Độc Quyền"
            tagColor="bg-emerald-100 text-emerald-800"
            gradientColor="from-emerald-400 to-emerald-700"
            iconColor="text-emerald-600"
            features={[
              { icon: <Leaf size={16} />, text: "Bền Vững" },
              { icon: <Gem size={16} />, text: "Tài Sản Quý" }
            ]}
            buttonText="Xem Bộ Sưu Tập"
            buttonGradient="from-emerald-500 to-emerald-700"
            onOpenModal={onOpenModal}
          />

          <ProductCard 
            title="Tư Vấn Phát Hành"
            description="Hướng dẫn chuyên sâu để phát hành tài sản số của riêng bạn. Chúng tôi cung cấp hỗ trợ pháp lý và giải pháp kỹ thuật toàn diện."
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuBSoPf12WRR88Mdx06l8fW-FJZZ0GhuvX4ooKN8XdIAH1_wnSRyydOaRoeCUv8cNDpN3DG0A3Wg9qWjGxvDjlubl8SIicpy0FFslQFt0S2UymSXUoazbXfU3Asg2M4jF-Rcx6NLKEqXCAQhf0NJGFB3szKpXgTbeKja4DfaawDALAMAeMJpvG5EQG8mlCvmSlzgfbkAITEn5-GD6YmLIhBrwp5RXd-DlPm7i92P_GOB1EmMQTyyWhc4x4Y4c9vwEWMBLEMngpctC4o"
            tag="Dịch Vụ"
            tagColor="bg-blue-100 text-blue-800"
            gradientColor="from-blue-400 to-indigo-600"
            iconColor="text-blue-600"
            features={[
              { icon: <GraduationCap size={16} />, text: "Chuyên Gia" },
              { icon: <Rocket size={16} />, text: "Bệ Phóng" }
            ]}
            buttonText="Nhận Tư Vấn"
            buttonGradient="from-blue-500 to-indigo-600"
            onOpenModal={onOpenModal}
          />
        </div>
      </div>
    </section>
  );
};