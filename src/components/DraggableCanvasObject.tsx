import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { CanvasObject } from '../types';

interface DraggableCanvasObjectProps {
  object: CanvasObject;
  onContextMenu: (e: React.MouseEvent, object: CanvasObject) => void;
}

export function DraggableCanvasObject({ object, onContextMenu }: DraggableCanvasObjectProps) {
  const { attributes, listeners, setNodeRef, isDragging, transform } = useDraggable({
    id: object.id,
    data: {
        type: object.type,
        isGlass: object.isGlass,
        source: 'stage',
        id: object.id
    }
  });

  // Calculate accumulated position for visual rendering during drag (if not using DragOverlay for this part, 
  // or if we want the original to move).
  // Typically with DragOverlay, the original stays put (or fades) and overlay moves.
  // Here we fade the original.
  
  // Note: transform is null if not dragging.
  // Note: transform is null if not dragging.
  const x = object.x + (transform ? transform.x : 0);
  const y = object.y + (transform ? transform.y : 0);

  return (
    <g 
      ref={setNodeRef as any} 
      {...listeners} 
      {...attributes}
      style={{ cursor: isDragging ? 'grabbing' : 'grab', opacity: isDragging ? 0.2 : 1 }}
      onContextMenu={(e) => {
        e.preventDefault();
        onContextMenu(e, object);
      }}
    >
        {object.type === 'rect' && (
            <rect
                x={x}
                y={y}
                width={object.width}
                height={object.height}
                rx={10}
                fill={object.isGlass ? 'rgba(255,255,255,0.1)' : object.fill}
                stroke={object.isGlass ? 'rgba(255,255,255,0.4)' : 'none'}
                strokeWidth={object.isGlass ? 1 : 0}
                filter={object.isGlass ? 'url(#glass-filter)' : undefined}
            />
        )}
        
        {object.type === 'circle' && (
            <circle
                cx={x}
                cy={y}
                r={object.radius}
                fill={object.isGlass ? 'rgba(255,255,255,0.1)' : object.fill}
                stroke={object.isGlass ? 'rgba(255,255,255,0.4)' : 'none'}
                strokeWidth={object.isGlass ? 1 : 0}
                filter={object.isGlass ? 'url(#glass-filter)' : undefined}
            />
        )}
    </g>
  );
}
