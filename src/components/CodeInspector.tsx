import { useMemo } from 'react';
import { useCanvas } from '../store/CanvasContext';
import type { CanvasObject } from '../types';

export function CodeInspector() {
  const { canvasObjects } = useCanvas();

  const svgCode = useMemo(() => {
     return generateSVGString(canvasObjects);
  }, [canvasObjects]);

  return (
    <div className="h-full flex flex-col">
       <div className="flex-1 bg-gray-900 overflow-auto p-4">
         <pre className="font-mono text-xs text-green-400 break-all whitespace-pre-wrap">
           {svgCode}
         </pre>
       </div>
    </div>
  );
}

function generateSVGString(objects: CanvasObject[]): string {
    const renderSVGElement = (obj: CanvasObject) => {
        if (obj.type === 'rect') {
            return `  <rect 
    x="${obj.x}" 
    y="${obj.y}" 
    width="${obj.width}" 
    height="${obj.height}" 
    rx="10"
    fill="${obj.isGlass ? 'rgba(255,255,255,0.1)' : obj.fill}"
    ${obj.isGlass ? 'stroke="rgba(255,255,255,0.4)" stroke-width="1" filter="url(#glass-filter)"' : ''}
  />`;
        } else if (obj.type === 'circle') {
            return `  <circle 
    cx="${obj.x}" 
    cy="${obj.y}" 
    r="${obj.radius}"
    fill="${obj.isGlass ? 'rgba(255,255,255,0.1)' : obj.fill}"
    ${obj.isGlass ? 'stroke="rgba(255,255,255,0.4)" stroke-width="1" filter="url(#glass-filter)"' : ''}
  />`;
        }
        return '';
    };

    const solidLayer = objects.filter(obj => !obj.isGlass);
    const glassLayer = objects.filter(obj => obj.isGlass);

    const solidElementsStr = solidLayer.map(renderSVGElement).join('\n');
    const glassElementsStr = glassLayer.map(renderSVGElement).join('\n');

    return `<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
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

${solidElementsStr}
${glassElementsStr}
</svg>`;
}
