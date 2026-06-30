import { CursorGradient } from "@/components/ui/cursor-gradient";

export default function CursorDemo() {
  return (
    <div className="relative w-full h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden">
      <CursorGradient />
      
      <div className="relative z-10 text-center pointer-events-none">
        <h1 className="text-6xl font-bold mb-6 elegant-gradient-text">
          Interactive Cursor
        </h1>
        <p className="text-xl text-slate-400 max-w-lg mx-auto">
          Experience a dynamic, particle-emitting cursor that changes color based on its position. 
          Move your mouse to see the effect.
        </p>
      </div>
      
      <div className="absolute bottom-10 left-10 z-10 pointer-events-none">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Powered by Framer Motion
        </div>
      </div>
    </div>
  );
}
