import type { ReactNode } from 'react';


interface LayoutProps {
  palette: ReactNode;
  stage: ReactNode;
  rightPanel: ReactNode;
}

export function Layout({ palette, stage, rightPanel }: LayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50/50 font-sans text-gray-900">
      {/* Palette Sidebar */}
      <aside className="w-72 flex-none border-r border-gray-200 bg-white/80 backdrop-blur-md shadow-sm z-20 flex flex-col">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg flex items-center justify-center text-white font-bold">
            G
          </div>
          <div>
             <h1 className="text-lg font-bold tracking-tight text-gray-900 leading-none">GlassEngine</h1>
             <p className="text-[10px] font-medium text-gray-500 uppercase tracking-widest mt-1">Composer</p>
          </div>
        </div>
        <div className="p-4 overflow-y-auto flex-1">
          {palette}
        </div>
      </aside>

      {/* Stage Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[#e5e7eb]">
        <header className="h-14 border-b border-gray-200 bg-white/80 backdrop-blur flex items-center px-6 justify-between shadow-sm z-10">
          <span className="text-sm font-semibold text-gray-600 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Canvas
          </span>
        </header>
        <div className="flex-1 overflow-auto p-12 flex items-center justify-center relative shadow-inner">
           {/* Grid Background */}
           <div className="absolute inset-0 pointer-events-none opacity-[0.4]" 
                style={{ 
                    backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)', 
                    backgroundSize: '40px 40px' 
                }}>
           </div>
           {stage}
        </div>
      </main>

      {/* Right Panel (Inspector/Export) */}
      <aside className="w-[450px] flex-none border-l border-gray-200 bg-white shadow-xl z-20 flex flex-col">
        {rightPanel}
      </aside>
    </div>
  );
}
