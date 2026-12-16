export default function Loading() {
  return (
    <div className="min-h-screen bg-[#09090b] pt-32 pb-20 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Hero Skeleton */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="h-10 sm:h-12 w-3/4 max-w-xl rounded-xl bg-white/[0.06] animate-pulse" />
          <div className="h-5 w-2/3 max-w-lg rounded-lg bg-white/[0.04] animate-pulse" />
          <div className="h-5 w-1/2 max-w-md rounded-lg bg-white/[0.04] animate-pulse" />
        </div>

        {/* Media / Showcase Skeleton */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
          <div className="w-full max-w-[340px] aspect-[9/16] max-h-[480px] rounded-2xl bg-white/[0.05] border border-white/[0.06] animate-pulse" />
          <div className="hidden lg:flex flex-col gap-4 flex-1 w-full">
            <div className="h-8 w-64 rounded-lg bg-white/[0.06] animate-pulse" />
            <div className="h-4 w-96 rounded-lg bg-white/[0.04] animate-pulse" />
            <div className="grid grid-cols-3 gap-4 mt-2">
              <div className="h-72 rounded-2xl bg-white/[0.05] border border-white/[0.06] animate-pulse" />
              <div className="h-72 rounded-2xl bg-white/[0.05] border border-white/[0.06] animate-pulse" />
              <div className="h-72 rounded-2xl bg-white/[0.05] border border-white/[0.06] animate-pulse" />
            </div>
          </div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          {[...Array(3)].map((_, idx) => (
            <div
              key={idx}
              className="h-44 rounded-2xl bg-white/[0.04] border border-white/[0.06] animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
