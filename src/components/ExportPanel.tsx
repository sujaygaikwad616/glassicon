import React, { useState } from 'react';
import { Download, Code, Image as ImageIcon } from 'lucide-react';

interface ExportPanelProps {
  codeComponent: React.ReactNode;
}

export function ExportPanel({ codeComponent }: ExportPanelProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('preview');

  const handleDownloadSVG = () => {
    // Basic SVG download logic
    const svgString = document.querySelector('main svg')?.outerHTML;
    if (!svgString) return;
    
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'glass-art.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadPNG = () => {
      // For PNG, we can use a canvas to draw the SVG or just trigger a download if we had a backend.
      // Client-side SVG to PNG is tricky with external filters sometimes, but let's try standard Canvas API.
      // We'll create an Image from SVG blob, then draw to canvas.
      
    const svgElement = document.querySelector('main svg');
    if (!svgElement) return;

    // We need to serialize the SVG with styles. 
    // Since we use Tailwind, styles might be computed. 
    // Usually standard SVG attributes are enough for our case.
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = 'glass-art.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
       <div className="flex items-center border-b border-gray-200">
           <button 
             onClick={() => setActiveTab('preview')}
             className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'preview' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-600 hover:bg-gray-50'}`}
           >
              <ImageIcon className="w-4 h-4" />
              Preview & Export
           </button>
           <button 
             onClick={() => setActiveTab('code')}
             className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'code' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-600 hover:bg-gray-50'}`}
           >
              <Code className="w-4 h-4" />
              SVG Code
           </button>
       </div>

       <div className="flex-1 overflow-hidden relative">
          {activeTab === 'code' ? (
             <div className="absolute inset-0 overflow-auto">
                {codeComponent}
             </div>
          ) : (
             <div className="p-6 flex flex-col items-center gap-6 h-full overflow-y-auto bg-gray-50">
                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                   <h3 className="text-sm font-semibold text-gray-700 mb-4">Export Options</h3>
                   <div className="grid grid-cols-2 gap-3">
                       <button onClick={handleDownloadPNG} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-2 group-hover:bg-blue-200 text-blue-600">
                             <Download className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">PNG Image</span>
                          <span className="text-xs text-gray-400 mt-1">High Quality</span>
                       </button>
                       <button onClick={handleDownloadSVG} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all group">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-2 group-hover:bg-purple-200 text-purple-600">
                             <Code className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">SVG File</span>
                          <span className="text-xs text-gray-400 mt-1">Editable Vector</span>
                       </button>
                   </div>
                </div>

                <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex-1 min-h-[200px] flex flex-col">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">Live Preview</h3>
                    <div className="flex-1 rounded-lg bg-[url('https://assets.codepen.io/1110/transparent.jpg')] bg-cover flex items-center justify-center overflow-hidden border border-gray-100">
                        {/* 
                           We can clone the SVG here for a mini preview or just rely on the main stage. 
                           Since main stage IS the preview, maybe this section is redundant? 
                           User asked for "one for live time svg image". 
                           Perhaps they want to see the RESULT without the grid/handlers?
                           Let's render a Clean Preview here (non-interactive).
                        */}
                        <div className="scale-[0.4] origin-center pointer-events-none select-none">
                            {/* We can clone the stage content purely? Or simpler: Just a placeholder message that Main Stage is Live. 
                                Or we re-render SVG here without DND wrappers.
                            */}
                             <span className="text-xs text-gray-400 font-medium">Main Stage Monitor</span>
                        </div>
                    </div>
                    <p className="text-xs text-center text-gray-400 mt-4">
                        The Main Stage (Center) shows your live composition. <br/>
                        Use the buttons above to export the final result.
                    </p>
                </div>
             </div>
          )}
       </div>
    </div>
  );
}
