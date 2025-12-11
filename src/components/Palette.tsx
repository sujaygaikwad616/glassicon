import { Square, Circle } from 'lucide-react';
import type { ShapeType } from '../types';
import { DraggablePaletteItem } from './DraggablePaletteItem';

interface PaletteEffectiveItem {
  type: ShapeType;
  label: string;
  isGlass: boolean;
  icon: React.ReactNode;
}

const ITEMS: PaletteEffectiveItem[] = [
  { type: 'rect', label: 'Glass Rectangle', isGlass: true, icon: <Square className="w-4 h-4" /> },
  { type: 'circle', label: 'Glass Circle', isGlass: true, icon: <Circle className="w-4 h-4" /> },
  { type: 'rect', label: 'Solid Square', isGlass: false, icon: <Square className="w-4 h-4 fill-current" /> },
  { type: 'circle', label: 'Solid Circle', isGlass: false, icon: <Circle className="w-4 h-4 fill-current" /> },
];

export function Palette() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Shapes</h3>
        <div className="grid grid-cols-1 gap-2">
          {ITEMS.map((item, idx) => (
             <DraggablePaletteItem 
               key={idx}
               type={item.type}
               isGlass={item.isGlass}
               label={item.label}
               icon={item.icon}
             />
          ))}
        </div>
      </div>
    </div>
  );
}
