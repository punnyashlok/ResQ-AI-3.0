import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';

interface HoverRevealProps {
  minimal: React.ReactNode;
  revealed: React.ReactNode;
  className?: string;
  onSelect?: () => void;
  active?: boolean;
}

export const HoverReveal: React.FC<HoverRevealProps> = ({
  minimal,
  revealed,
  className = '',
  onSelect,
  active = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { playSound } = useSound();

  const handleMouseEnter = () => {
    setIsHovered(true);
    playSound('hover');
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    playSound('select');
    if (onSelect) onSelect();
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`group cursor-pointer transition-all duration-300 relative border-b border-[#202538]/60 py-3 ${
        active ? 'border-[#ff5500] bg-[#121522]/40' : 'hover:border-[#8c92a4]/40 hover:bg-[#121522]/20'
      } ${className}`}
    >
      <div className="flex items-center justify-between w-full">
        {minimal}
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isHovered || active ? 'max-h-48 opacity-100 mt-2.5 filter-none' : 'max-h-0 opacity-0 mt-0 blur-sm'
        }`}
      >
        {revealed}
      </div>
    </div>
  );
};
