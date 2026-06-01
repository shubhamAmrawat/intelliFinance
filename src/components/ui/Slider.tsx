import React, { useState, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (val: number) => string;
  className?: string;
  minLabel?: string;
  maxLabel?: string;
  allowDirectInput?: boolean;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue = (val) => val.toString(),
  className,
  minLabel,
  maxLabel,
  allowDirectInput = false
}) => {
  // Calculate percentage of track completed
  const percentage = ((value - min) / (max - min)) * 100;
  
  // Local state for text input to allow fluid typing
  const [localInput, setLocalInput] = useState(value.toString());

  useEffect(() => {
    setLocalInput(value.toString());
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valStr = e.target.value;
    setLocalInput(valStr);
    const val = Number(valStr);
    if (!isNaN(val) && valStr !== '') {
      // Propagate change if it is a number
      onChange(val);
    }
  };

  const handleInputBlur = () => {
    const val = Number(localInput);
    const clampedVal = Math.min(max, Math.max(min, isNaN(val) ? min : val));
    // Apply step rounding if applicable
    const steppedVal = Math.round(clampedVal / step) * step;
    const finalVal = Math.min(max, Math.max(min, steppedVal));
    
    onChange(finalVal);
    setLocalInput(finalVal.toString());
  };

  return (
    <div className={twMerge("space-y-2", className)}>
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-neutral-550 dark:text-neutral-400">{label}</span>
        {allowDirectInput ? (
          <div className="flex items-center space-x-1 text-neutral-900 font-bold dark:text-neutral-50 bg-neutral-50 dark:bg-neutral-900 px-2 py-0.5 rounded-lg border border-neutral-200 dark:border-neutral-800 focus-within:ring-1 focus-within:ring-emerald-500">
            <span className="text-neutral-400 text-xs">₹</span>
            <input
              type="number"
              min={min}
              max={max}
              step={step}
              value={localInput}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className="w-20 bg-transparent text-right outline-none text-xs font-bold border-none text-neutral-900 dark:text-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        ) : (
          <span className="text-neutral-900 font-semibold dark:text-neutral-50 bg-neutral-50 dark:bg-neutral-900 px-2.5 py-1 rounded-md border border-neutral-100 dark:border-neutral-800">
            {formatValue(value)}
          </span>
        )}
      </div>

      <div className="relative flex items-center">
        {/* Underlay Track */}
        <div className="absolute left-0 right-0 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 pointer-events-none" />
        
        {/* Active Progress Overlay */}
        <div 
          className="absolute h-1.5 rounded-full bg-neutral-950 dark:bg-neutral-50 pointer-events-none" 
          style={{ width: `${percentage}%` }}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-6 opacity-100 z-10 accent-neutral-950 dark:accent-neutral-50 cursor-pointer"
          style={{
            background: 'transparent',
            WebkitAppearance: 'none'
          }}
        />
      </div>

      <div className="flex justify-between text-xs text-neutral-400 dark:text-neutral-500 font-medium">
        <span>{minLabel || formatValue(min)}</span>
        <span>{maxLabel || formatValue(max)}</span>
      </div>
    </div>
  );
};
