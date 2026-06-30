import { SplineSceneBasic } from "@/components/spline-scene-demo"

export default function SplineDemoPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl">
        <SplineSceneBasic />
      </div>
    </div>
  )
}
