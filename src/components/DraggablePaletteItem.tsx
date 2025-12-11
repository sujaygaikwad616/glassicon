import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { ShapeType } from '../types';
import { PaletteItemView } from './PaletteItemView';

interface DraggablePaletteItemProps {
  type: ShapeType;
  isGlass: boolean;
  label: string;
  icon: React.ReactNode;
}

export function DraggablePaletteItem({ type, isGlass, label, icon }: DraggablePaletteItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}-${isGlass ? 'glass' : 'solid'}`,
    data: {
      type,
      isGlass,
      source: 'palette'
    }
  });

  return (
    <div ref={setNodeRef} {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing outline-none">
      <PaletteItemView isGlass={isGlass} label={label} icon={icon} isDragging={isDragging} />
    </div>
  );
}
