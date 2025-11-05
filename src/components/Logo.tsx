import React from 'react';
import { Building2, Crown } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showIndustries?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showText = true, 
  showIndustries = false,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl'
  };

  const subTextSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        <img 
          src="/icon.png" 
          alt="Vishwakarma AI" 
          className="w-full h-full object-contain drop-shadow-lg"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-teal-500/20 to-emerald-600/20 rounded-2xl blur-xl animate-pulse"></div>
        {size !== 'sm' && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
            <Crown className="w-2.5 h-2.5 text-white" />
          </div>
        )}
      </div>
      {showText && (
        <div className="flex flex-col">
          <h1 className={`${textSizeClasses[size]} font-bold bg-gradient-to-r from-cyan-500 via-teal-600 to-emerald-600 bg-clip-text text-transparent`}>
            Vishwakarma AI
          </h1>
          {size !== 'sm' && (
            <div className="flex flex-col">
              <p className={`${subTextSizeClasses[size]} text-gray-500 dark:text-gray-400 font-medium`}>
                Multi-Model Intelligence
              </p>
              {showIndustries && (
                <p className={`${subTextSizeClasses[size]} text-gray-400 dark:text-gray-500 font-medium flex items-center space-x-1`}>
                  <Building2 className="w-3 h-3" />
                  <span>Vishwakarma Industries</span>
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;