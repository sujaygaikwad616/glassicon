import { useEffect, useRef } from 'react';
import { useCanvas } from '../store/CanvasContext';
import type { CanvasObject } from '../types';

interface ContextMenuProps {
  object: CanvasObject;
  position: { x: number; y: number };
  onClose: () => void;
}

export function ContextMenu({ object, position, onClose }: ContextMenuProps) {
  const { moveObjectToFront, moveObjectToBack } = useCanvas();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const handleBringToFront = () => {
    moveObjectToFront(object.id);
    onClose();
  };

  const handleSendToBack = () => {
    moveObjectToBack(object.id);
    onClose();
  };

  return (
    <div 
      ref={menuRef}
      className="absolute bg-white border border-gray-200 shadow-lg rounded-md py-1 z-50 min-w-[120px]"
      style={{ left: position.x, top: position.y }}
    >
      <button 
        onClick={handleBringToFront}
        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        Bring to Front
      </button>
      <button 
        onClick={handleSendToBack}
        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        Send to Back
      </button>
    </div>
  );
}
