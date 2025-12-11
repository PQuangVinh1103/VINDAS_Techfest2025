import React, { useState } from 'react';
import { Gift } from 'lucide-react';
import { Logo } from './Logo';

// Enhanced prize list with gradient definitions
const PRIZES = [
  { id: 1, text: "Voucher NFT Sâm Ngọc Linh", color: "#6D28D9", gradient: ["#8B5CF6", "#6D28D9"], textColor: "#FFFFFF" },
  { id: 2, text: "Khoá học Đầu tư Bạc (369k)", color: "#3B82F6", gradient: ["#60A5FA", "#2563EB"], textColor: "#FFFFFF" },
  { id: 3, text: "Tư vấn 1:1 Chiến lược", color: "#10B981", gradient: ["#34D399", "#059669"], textColor: "#FFFFFF" },
  { id: 4, text: "Báo cáo Tư vấn Cá nhân", color: "#F59E0B", gradient: ["#FBBF24", "#D97706"], textColor: "#FFFFFF" },
  { id: 5, text: "Voucher NFT Sâm Ngọc Linh", color: "#6D28D9", gradient: ["#8B5CF6", "#6D28D9"], textColor: "#FFFFFF" },
  { id: 6, text: "Khoá học Đầu tư Bạc (369k)", color: "#3B82F6", gradient: ["#60A5FA", "#2563EB"], textColor: "#FFFFFF" },
  { id: 7, text: "Tư vấn 1:1 Chiến lược", color: "#10B981", gradient: ["#34D399", "#059669"], textColor: "#FFFFFF" },
  { id: 8, text: "Báo cáo Tư vấn Cá nhân", color: "#F59E0B", gradient: ["#FBBF24", "#D97706"], textColor: "#FFFFFF" },
];

interface LuckyWheelProps {
  onWin: (prizeName: string) => void;
}

export const LuckyWheel: React.FC<LuckyWheelProps> = ({ onWin }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  
  // Wheel configuration
  const size = 500; // SVG viewBox size
  const center = size / 2;
  const radius = size / 2 - 20; // Radius inside padding
  const totalSegments = PRIZES.length;
  const anglePerSegment = 360 / totalSegments;

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    
    // Random spin logic
    const randomOffset = Math.floor(Math.random() * 360);
    const extraSpins = 360 * 5; // Spin at least 5 times
    // Ensure we land nicely in a segment
    const newRotation = rotation + extraSpins + randomOffset; 
    
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      
      // Calculate winner
      // The pointer is at TOP (270deg in SVG coords, or we just rotate the container).
      // Let's assume pointer is at 0 degrees visual (top).
      // The rotation applies to the whole group.
      
      const normalizedRotation = newRotation % 360;
      // Invert rotation to find the segment at the top
      const effectiveAngle = (360 - normalizedRotation) % 360;
      
      const winningIndex = Math.floor(effectiveAngle / anglePerSegment);
      // Clamp index just in case
      const safeIndex = winningIndex >= 0 && winningIndex < PRIZES.length ? winningIndex : 0;
      
      onWin(PRIZES[safeIndex].text);
    }, 5000); // 5s match duration
  };

  // Helper to create pie slice path
  const getSlicePath = (idx: number) => {
    const startAngle = (idx * anglePerSegment) - 90; // Start at -90 (top)
    const endAngle = startAngle + anglePerSegment;
    
    // Convert to radians
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    return `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Text Side */}
        <div className="flex-1 text-center md:text-left z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 animate-pulse">
            <Gift size={18} />
            <span>Quà Tặng Độc Quyền</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl text-slate-900 dark:text-white mb-6 leading-tight">
            Vòng Quay <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary filter drop-shadow-sm">
              May Mắn Vindas
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
            Tham gia ngay để nhận những phần quà giá trị: <span className="font-bold text-primary">Voucher NFT</span>, <span className="font-bold text-secondary">Khoá học đầu tư</span>, và gói tư vấn chiến lược 1:1.
          </p>
          <button 
            onClick={spinWheel}
            disabled={isSpinning}
            className="group relative bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-10 py-4 rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            {isSpinning ? "Đang quay..." : "QUAY NGAY"}
          </button>
        </div>

        {/* Wheel Side */}
        <div className="flex-1 flex justify-center items-center relative z-10 scale-90 md:scale-100">
          <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
            
            {/* Pointer (Static at Top) */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-30 text-red-500 filter drop-shadow-xl transform translate-y-2 pointer-events-none">
               <div className="w-12 h-16 bg-gradient-to-b from-red-500 to-red-700 clip-path-polygon-[50%_100%,_0%_0%,_100%_0%] shadow-lg rounded-t-lg"></div>
            </div>

            {/* The SVG Wheel */}
            <div 
              className="w-full h-full relative transition-transform duration-[5000ms] cubic-bezier(0.2, 0.8, 0.2, 1)"
              style={{ 
                transform: `rotate(${rotation}deg)`,
              }}
            >
              <svg 
                viewBox={`0 0 ${size} ${size}`} 
                className="w-full h-full drop-shadow-2xl"
              >
                <defs>
                   {/* Create gradients for each prize type */}
                   {PRIZES.map((prize, idx) => (
                      <linearGradient key={`grad-${idx}`} id={`grad-${idx}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={prize.gradient[0]} />
                        <stop offset="100%" stopColor={prize.gradient[1]} />
                      </linearGradient>
                   ))}
                   <filter id="inner-glow">
                      <feGaussianBlur stdDeviation="2.5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="arithmetic" k2="-1" k3="1" />
                   </filter>
                </defs>
                
                {/* Outer Ring */}
                <circle cx={center} cy={center} r={size/2 - 5} fill="#1e293b" stroke="url(#grad-0)" strokeWidth="10" />

                {/* Segments */}
                <g>
                  {PRIZES.map((prize, index) => {
                    const midAngle = ((index * anglePerSegment) - 90) + (anglePerSegment / 2);
                    return (
                      <g key={index}>
                        <path 
                          d={getSlicePath(index)} 
                          fill={`url(#grad-${index})`}
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="2"
                        />
                        {/* Text Group */}
                        <g transform={`
                            translate(${center}, ${center}) 
                            rotate(${midAngle + 90}) 
                            translate(0, -${radius * 0.65}) 
                            rotate(-90)
                          `}>
                           <text 
                              textAnchor="middle" 
                              dominantBaseline="middle" 
                              fill="white" 
                              fontSize="14" 
                              fontWeight="bold"
                              className="font-display uppercase tracking-wider"
                              style={{ textShadow: '0px 1px 2px rgba(0,0,0,0.3)' }}
                           >
                             {/* Split text for better fit */}
                             {prize.text.length > 20 ? (
                                <>
                                  <tspan x="0" dy="-0.6em">{prize.text.substring(0, 15)}...</tspan>
                                  <tspan x="0" dy="1.2em">Quà Tặng</tspan>
                                </>
                             ) : (
                                prize.text.split(" ").reduce((acc: any[], word, i, arr) => {
                                    // Simple wrap logic for 2 lines
                                    if (i === Math.floor(arr.length / 2) && arr.length > 2) {
                                        acc.push(<tspan x="0" dy="1.2em" key={i}>{word}</tspan>);
                                    } else {
                                        // initial tspan or append
                                        if (acc.length === 0) acc.push(<tspan x="0" dy="0" key={i}>{word} </tspan>);
                                        else acc[acc.length-1] = <tspan x="0" dy={acc.length > 1 ? "1.2em" : "0"} key={i}>{acc[acc.length-1].props.children} {word}</tspan>;
                                    }
                                    return acc;
                                }, [])
                             )}
                           </text>
                        </g>
                      </g>
                    );
                  })}
                </g>
              </svg>
              
               {/* Center Cap - Now Clickable */}
                <div 
                  onClick={spinWheel}
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white dark:bg-slate-900 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.3)] flex items-center justify-center z-20 border-[6px] border-slate-200 dark:border-slate-700 transition-all duration-300 hover:scale-110 active:scale-95 ${isSpinning ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  title="Click to Spin!"
                >
                    <div className="bg-gradient-to-br from-primary to-secondary p-1.5 rounded-full w-14 h-14 flex items-center justify-center">
                        <Logo className="w-full h-full text-white p-2" />
                    </div>
                </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};