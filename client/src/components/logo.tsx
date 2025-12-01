import { useLocation } from "wouter";
import { Moon } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation("/");
  };

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-12 h-12"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  };

  const iconSizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6"
  };

  return (
    <button 
      onClick={handleClick}
      className={`flex items-center gap-2 hover:opacity-80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-lg p-2 ${className}`}
    >
      {/* Logo Icon - Using existing mystical gradient */}
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-mystical-500 to-amber-500 rounded-lg flex items-center justify-center shadow-md flex-shrink-0`}>
        <Moon className={`${iconSizeClasses[size]} text-white`} />
      </div>
      
      {/* Logo Text - Using existing gradient-text class */}
      <span className={`font-bold gradient-text ${textSizeClasses[size]} leading-none`}>
        ShadowPath
      </span>
    </button>
  );
}