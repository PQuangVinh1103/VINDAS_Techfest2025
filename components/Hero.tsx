import React from 'react';

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <header className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
          <span className="bg-gradient-to-r from-primary to-secondary text-gradient">
            Số Hóa Tài Sản Thực
          </span>
          <br />
          <span className="text-slate-900 dark:text-white">
            Đón Đầu Cơ Hội Trong Kỷ Nguyên Số
          </span>
        </h1>
        
        <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-lg md:text-xl mb-10 leading-relaxed">
          Trải nghiệm nền tảng vật chất và giá trị cốt lõi của tài sản thực. kết hợp với tính ưu việt, an toàn và minh bạch của công nghệ blockchain. Vindas là cầu nối vững chắc giữa tài chính truyền thống và DeFi.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={onOpenModal}
            className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-0.5 transition-all duration-300"
          >
            Khám Phá Tài Sản
          </button>
          <button 
            onClick={onOpenModal}
            className="border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-8 py-3.5 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Tìm Hiểu Thêm
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="mt-20 max-w-5xl mx-auto relative group">
        <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent z-10 h-32 bottom-0 top-auto"></div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
             <img 
                alt="Abstract Bull Market Digital Art" 
                className="w-full h-auto md:h-[500px] object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQZwZhcfHjHGYXOWpxHsnDVt3czNZR97Z_Ql0Pye1omh7i1kZGd46LqDoYjq2UlsDEXnviYhJ7rkQ0hrKAg4mdvL_JiCeoLr2cioHvwKSEiugDOGa6qA5e30KGXpICCp-b3Ezik3g0q5zSZArEN7n_5ib3m2eu6xXlSL9aCB0EQFQ5gvpMh3ST-N00rKoTMI-OK6aHCFDAao31Le0jmVYpUpHqlrQz_prIHuCvZss145lKjIT43fm1tttZlobCsRoVblDArxAp5Rc"
            />
        </div>
      </div>
    </header>
  );
};