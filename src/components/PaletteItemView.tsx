import React from 'react';
import { cn } from '../lib/utils';

export interface PaletteItemViewProps {
  isGlass: boolean;
  label: string;
  icon: React.ReactNode;
  isDragging?: boolean;
}

export function PaletteItemView({ isGlass, label, icon, isDragging }: PaletteItemViewProps) {
  return (
    <div
      className={cn(
        "group flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-white shadow-sm",
        isDragging ? "opacity-50" : "hover:border-blue-500 hover:shadow-md",
        isGlass ? "bg-opacity-50 backdrop-blur-sm" : ""
      )}
    >
      <div className={cn(
        "p-2 rounded-md",
        isGlass ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-600"
      )}>
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-[10px] text-gray-400">{isGlass ? 'Frosted Glass' : 'Solid Color'}</span>
      </div>
    </div>
  );
}
