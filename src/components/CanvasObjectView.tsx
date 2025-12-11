import type { CanvasObject } from '../types';

export interface CanvasObjectViewProps {
  object: CanvasObject;
  isDragging?: boolean;
}

export function CanvasObjectView({ object }: CanvasObjectViewProps) {
  // We use object props but override x/0 y/0 if we are rendering for overlay?
  // Actually overlay usually positions it absolutely via CSS transform from dnd-kit.
  // So inside the overlay, the SVG shape should be at 0,0 or relative.
  // BUT wait, DraggableCanvasObject renders it at specific x/y coordinates inside the SVG.
  // When dragging, we still render the original at x/y (maybe dimmed).
  // The OVERLAY should render a COPY.
  
  // If we render the overlay into the <svg>, we need `DragOverlay` to be inside `svg`?
  // `dnd-kit`'s `DragOverlay` generally appends to document body (Portal).
  // So we can't easily put it inside the SVG unless we customize the portal container.
  // If `DragOverlay` is outside SVG, we can't render `<rect>` or `<circle>` directly unless we wrap them in an `<svg>`.
  
  // Strategy: The DragOverlay will render a small SVG containing just this shape.
  // The shape should be positioned at (0,0) inside this mini-SVG? 
  // Or we just style the overlay div size to match?
  
  return (
     <svg 
       width={object.type === 'rect' ? object.width : (object.radius! * 2 + 2)}
       height={object.type === 'rect' ? object.height : (object.radius! * 2 + 2)}
       className="overflow-visible"
       style={{ opacity: 0.8 }}
     >
        {object.type === 'rect' && (
            <rect
                x={0}
                y={0}
                width={object.width}
                height={object.height}
                rx={10}
                fill={object.isGlass ? 'rgba(255,255,255,0.1)' : object.fill}
                stroke={object.isGlass ? 'rgba(255,255,255,0.4)' : 'none'}
                strokeWidth={object.isGlass ? 1 : 0}
                // Filter needs ID reference. ID usually works across document but safer if unique or duplicated.
                // If we use same filter ID, it should work if the filter is defined in the main SVG.
                // But DragOverlay might be in a different context.
                // We'll skip filter for drag preview or duplicate defs?
                // Let's duplicate defs or skip for simplicity of drag.
            />
        )}
        
        {object.type === 'circle' && (
            <circle
                cx={object.radius}
                cy={object.radius}
                r={object.radius}
                fill={object.isGlass ? 'rgba(255,255,255,0.1)' : object.fill}
                stroke={object.isGlass ? 'rgba(255,255,255,0.4)' : 'none'}
                strokeWidth={object.isGlass ? 1 : 0}
            />
        )}
     </svg>
  );
}
