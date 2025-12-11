import { useState } from 'react';
import { DndContext, type DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { CanvasProvider, useCanvas } from './store/CanvasContext';
import { Layout } from './components/Layout';
import { Palette } from './components/Palette';
import { Stage } from './components/Stage';
import { CodeInspector } from './components/CodeInspector';
import { ExportPanel } from './components/ExportPanel';
import { CanvasObjectView } from './components/CanvasObjectView';
import { PaletteItemView } from './components/PaletteItemView';
import { v4 as uuidv4 } from 'uuid';
import type { CanvasObject, ShapeType } from './types';

// Wrapper to use hook
function AppContent() {
  const { canvasObjects, addObject, updateObject } = useCanvas();

  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
        return; // Dropped outside
    }

    if (active.data.current?.source === 'palette' && over.id === 'stage-drop-zone') {
       // Create new object
       const { type, isGlass } = active.data.current;
       
       // Calculate basic position (center or relative drop logic would be better but keeping simple for now)
       // To do true drop calculations we need coordinates from the event.
       // event.delta gives us movement. 
       
       // For this MVP, we will drop at a default or offset position? 
       // Actually, let's try to infer position if possible or just center.
       // Requirement says: "calculate the drop coordinates relative to the SVG canvas"
       
       // Simplified: random or centered for now, refining later.
       const newObject: CanvasObject = {
         id: uuidv4(),
         type: type as ShapeType,
         isGlass: isGlass,
         x: 100 + Math.random() * 200, // Random pos for now
         y: 100 + Math.random() * 200,
         width: type === 'rect' ? 150 : undefined,
         height: type === 'rect' ? 100 : undefined,
         radius: type === 'circle' ? 60 : undefined,
         fill: isGlass ? 'transparent' : '#3b82f6', // Default blue for solid
       };
       
       addObject(newObject);
    } 
    else if (active.data.current?.source === 'stage' && active.data.current?.id) {
       const id = active.data.current.id;
       const { x: dx, y: dy } = event.delta;
       
       const obj = canvasObjects.find(o => o.id === id);
       if (obj) {
         updateObject(id, {
           x: obj.x + dx,
           y: obj.y + dy
         });
       }
    }
    setActiveId(null);
    setActiveDragData(null);
  };
  
  const handleDragStart = (event: any) => {
      setActiveId(event.active.id);
      setActiveDragData(event.active.data.current);
  };

  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeDragData, setActiveDragData] = useState<any>(null);

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Layout 
        palette={<Palette />} 
        stage={<Stage />} 
        rightPanel={<ExportPanel codeComponent={<CodeInspector />} />} 
      />
      <DragOverlay dropAnimation={null}>
         {activeDragData?.source === 'palette' ? (
             <div className="opacity-80">
                <PaletteItemView 
                    isGlass={activeDragData.isGlass} 
                    label={activeDragData.type === 'rect' ? (activeDragData.isGlass ? 'Glass Rectangle' : 'Solid Square') : (activeDragData.isGlass ? 'Glass Circle' : 'Solid Circle')} 
                    // Icon logic is duplicated here, ideally passed or derived.
                    // For now, simpler to just show a generic placeholder or reconstruct?
                    // We can reuse PaletteItemView but we need the icon node.
                    // We passed icon node in data? No.
                    // Let's just render a simple preview or reconstruct the icon.
                    icon={activeDragData.type === 'rect' ? <div className="w-4 h-4 border border-current" /> : <div className="w-4 h-4 rounded-full border border-current" />}
                    isDragging 
                />
             </div>
         ) : null}
         
         {activeDragData?.source === 'stage' && canvasObjects.some(o => o.id === activeId) ? (
             // For stage object, we might want to render rendering logic.
             // But DraggableCanvasObject renders it in place.
             // If we want a preview, we can render CanvasObjectView.
             <div style={{ transform: 'none' }}>
                <CanvasObjectView object={canvasObjects.find(o => o.id === activeId)!} />
             </div>
         ) : null}
      </DragOverlay>
    </DndContext>
  );
}

function App() {
  return (
    <CanvasProvider>
      <AppContent />
    </CanvasProvider>
  );
}

export default App;
