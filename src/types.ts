export type ShapeType = 'rect' | 'circle';

export interface CanvasObject {
  id: string; // Unique UUID
  type: ShapeType;
  isGlass: boolean; // Crucial distinction
  x: number;
  y: number;
  width?: number; // for rects
  height?: number; // for rects
  radius?: number; // for circles
  fill: string; // Hex color for solid objects, ignored if isGlass is true
}
