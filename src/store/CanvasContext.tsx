import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { CanvasObject } from '../types';

interface CanvasContextType {
  canvasObjects: CanvasObject[];
  setCanvasObjects: React.Dispatch<React.SetStateAction<CanvasObject[]>>;
  addObject: (object: CanvasObject) => void;
  updateObject: (id: string, updates: Partial<CanvasObject>) => void;
  removeObject: (id: string) => void;
  moveObjectToFront: (id: string) => void;
  moveObjectToBack: (id: string) => void;
}

const CanvasContext = createContext<CanvasContextType | undefined>(undefined);

export const CanvasProvider = ({ children }: { children: ReactNode }) => {
  const [canvasObjects, setCanvasObjects] = useState<CanvasObject[]>([]);

  const addObject = (object: CanvasObject) => {
    setCanvasObjects((prev) => [...prev, object]);
  };

  const updateObject = (id: string, updates: Partial<CanvasObject>) => {
    setCanvasObjects((prev) =>
      prev.map((obj) => (obj.id === id ? { ...obj, ...updates } : obj))
    );
  };

  const removeObject = (id: string) => {
    setCanvasObjects((prev) => prev.filter((obj) => obj.id !== id));
  };

  const moveObjectToFront = (id: string) => {
    setCanvasObjects((prev) => {
      const index = prev.findIndex((obj) => obj.id === id);
      if (index === -1) return prev;
      const newArr = [...prev];
      const [item] = newArr.splice(index, 1);
      newArr.push(item);
      return newArr;
    });
  };

  const moveObjectToBack = (id: string) => {
    setCanvasObjects((prev) => {
      const index = prev.findIndex((obj) => obj.id === id);
      if (index === -1) return prev;
      const newArr = [...prev];
      const [item] = newArr.splice(index, 1);
      newArr.unshift(item);
      return newArr;
    });
  };

  return (
    <CanvasContext.Provider
      value={{
        canvasObjects,
        setCanvasObjects,
        addObject,
        updateObject,
        removeObject,
        moveObjectToFront,
        moveObjectToBack,
      }}
    >
      {children}
    </CanvasContext.Provider>
  );
};

export const useCanvas = () => {
  const context = useContext(CanvasContext);
  if (!context) {
    throw new Error('useCanvas must be used within a CanvasProvider');
  }
  return context;
};
