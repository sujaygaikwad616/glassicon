import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useCanvas } from '../store/CanvasContext';
import { DraggableCanvasObject } from './DraggableCanvasObject';
import { ContextMenu } from './ContextMenu';
import type { CanvasObject } from '../types';

export function Stage() {
  const { canvasObjects } = useCanvas();
  const { setNodeRef, isOver } = useDroppable({
    id: 'stage-drop-zone',
  });

  const [contextMenu, setContextMenu] = useState<{ object: CanvasObject; position: { x: number; y: number } } | null>(null);

  const handleContextMenu = (e: React.MouseEvent, object: CanvasObject) => {
    e.preventDefault();
    // Get Mouse position relative to the stage container would be ideal, 
    // but fixed position works for context menu usually. 
    // We'll use page coordinates or similar.
    // The Stage has a relative positioning context? 
    // Actually, let's just use e.clientX/Y relative to viewport for the fixed/absolute menu
    
    // We need to calculate position relative to the stage div if we put the menu inside it.
    // However, the stage div has 'relative' and 'overflow-hidden'. 
    // If 'overflow-hidden' is on, the menu might be clipped.
    // Let's put the menu outside the SVG but inside the container? 
    // If container has overflow-hidden, clipped.
    // Typically context menus are portals or fixed.
    
    // For simplicity, let's try computing relative to the rect of the stage.
    const rect = (e.currentTarget as Element).closest('div')?.getBoundingClientRect();
    if(rect) {
        setContextMenu({
            object,
            position: {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            }
        });
    }
  };

  return (
    <div 
      ref={setNodeRef}
      className={`bg-white shadow-sm border border-gray-200 rounded-md overflow-hidden relative transition-colors ${isOver ? 'ring-2 ring-blue-400 bg-blue-50' : ''}`} 
      style={{ width: 800, height: 600 }}
    >
       {contextMenu && (
           <ContextMenu 
             object={contextMenu.object} 
             position={contextMenu.position} 
             onClose={() => setContextMenu(null)} 
           />
       )}
       <svg 
         width="800" 
         height="600" 
         viewBox="0 0 800 600" 
         xmlns="http://www.w3.org/2000/svg"
         className="w-full h-full block"
       >
         <defs>
            <filter id="glass-filter" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur in="BackgroundImage" stdDeviation="8" result="blurredBackground"/>
                <feComposite in="blurredBackground" in2="SourceAlpha" operator="in" result="clippedBlur"/>
                <feMerge>
                    <feMergeNode in="clippedBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
         </defs>

         {/* Render Objects */}
         {/* Render Solids First */}
         {canvasObjects.filter(obj => !obj.isGlass).map((obj) => (
            <DraggableCanvasObject key={obj.id} object={obj} onContextMenu={handleContextMenu} />
         ))}
         
         {/* Render Glass Second */}
         {canvasObjects.filter(obj => obj.isGlass).map((obj) => (
            <DraggableCanvasObject key={obj.id} object={obj} onContextMenu={handleContextMenu} />
         ))}
       </svg>
    </div>
  );
}
