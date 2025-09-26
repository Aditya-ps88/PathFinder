import { useEffect, useState } from "react";

const TaskProgressChart = () => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const progress = 70;
  const radius = 90;
  const strokeWidth = 16;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${(animatedProgress / 100) * circumference} ${circumference}`;

  // Animate progress on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 200);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-pathfinder-dark mb-4 sm:mb-6">
        Task Progress
      </h3>
      
      <div className="flex items-center justify-center">
        <div className="relative">
          {/* Outer glow effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pathfinder-primary/20 to-pathfinder-secondary/20 blur-sm" />
          
          <svg
            height={radius * 2}
            width={radius * 2}
            className="relative z-10 transform -rotate-90 w-full max-w-[180px] h-auto"
          >
            {/* Background circle with subtle gradient */}
            <defs>
              <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--pathfinder-primary))" />
                <stop offset="50%" stopColor="hsl(var(--pathfinder-secondary))" />
                <stop offset="100%" stopColor="hsl(var(--pathfinder-accent))" />
              </linearGradient>
              
              {/* Shadow filter */}
              <filter id="dropshadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.1)"/>
              </filter>
            </defs>
            
            {/* Background circle */}
            <circle
              stroke="url(#bgGradient)"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="drop-shadow-sm"
            />
            
            {/* Progress circle */}
            <circle
              stroke="url(#progressGradient)"
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeLinecap="round"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="transition-all duration-[1500ms] ease-out drop-shadow-md"
              filter="url(#dropshadow)"
            />
            
            {/* Inner accent ring */}
            <circle
              stroke="hsl(var(--pathfinder-accent))"
              fill="transparent"
              strokeWidth={3}
              strokeDasharray={`${(animatedProgress / 100) * circumference * 0.8} ${circumference}`}
              strokeLinecap="round"
              r={normalizedRadius - 8}
              cx={radius}
              cy={radius}
              className="transition-all duration-[1800ms] ease-out opacity-60"
            />
          </svg>
          
          {/* Center content with better positioning */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="flex items-baseline justify-center">
                <span className="text-4xl sm:text-5xl font-bold text-pathfinder-dark leading-none">
                  {Math.round(animatedProgress)}
                </span>
                <span className="text-xl sm:text-2xl font-semibold text-pathfinder-secondary ml-1">
                  %
                </span>
              </div>
              <div className="text-xs text-pathfinder-dark/60 font-medium mt-1">
                Complete
              </div>
            </div>
          </div>

          {/* Progress indicator dots */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full h-full">
              {/* Progress milestone markers */}
              {[25, 50, 75, 100].map((milestone, index) => {
                const angle = (milestone / 100) * 360 - 90; // Adjust for rotation
                const x = radius + (normalizedRadius + 12) * Math.cos((angle * Math.PI) / 180);
                const y = radius + (normalizedRadius + 12) * Math.sin((angle * Math.PI) / 180);
                const isReached = animatedProgress >= milestone;
                
                return (
                  <div
                    key={milestone}
                    className={`absolute w-2 h-2 rounded-full transition-all duration-1000 ${
                      isReached 
                        ? "bg-pathfinder-primary shadow-md scale-110" 
                        : "bg-gray-300"
                    }`}
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      transform: "translate(-50%, -50%)",
                      transitionDelay: `${index * 200 + 800}ms`
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskProgressChart;
