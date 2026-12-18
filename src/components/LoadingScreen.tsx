export default function LoadingScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Circle"
      className="relative min-h-screen flex flex-col
                 items-center justify-center bg-slate-50
                 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96
                      rounded-full bg-blue-200/40 blur-3xl" />

      <div className="absolute -bottom-32 -left-32 w-96 h-96
                      rounded-full bg-indigo-200/40 blur-3xl" />

      {/* Loading Content */}
      <div className="relative z-10 flex flex-col
                      items-center justify-center">

        {/* Animated Logo */}
        <div className="relative w-24 h-24 flex
                        items-center justify-center mb-6">

          {/* Outer Spinner */}
          <div className="absolute inset-0 rounded-full
                          border-4 border-blue-100
                          border-t-blue-600
                          motion-safe:animate-spin" />

          {/* Circle Logo */}
          <div className="w-14 h-14 rounded-full
                          border-[5px] border-blue-600
                          flex items-center justify-center">

            <div className="w-4 h-4 rounded-full
                            bg-blue-600
                            motion-safe:animate-pulse" />

          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-5xl font-extrabold
                       tracking-tight text-[#101c38]">
          Circle<span className="text-blue-600">.</span>
        </h1>

        <p className="text-slate-500 mt-3">
          Connecting you to your world.
        </p>

        {/* Animated Progress Bar */}
        <div className="w-48 h-1.5 bg-blue-100
                        rounded-full overflow-hidden mt-8">

          <div className="h-full w-[45%] bg-blue-600
                          rounded-full loading-progress" />

        </div>

        <p className="text-sm text-slate-400 mt-4
                      motion-safe:animate-pulse">
          Loading...
        </p>

      </div>

      {/* Copyright */}
      <p className="absolute bottom-6 text-sm text-slate-400">
        © 2026 Circle. All rights reserved.
      </p>

    </div>
  );
}