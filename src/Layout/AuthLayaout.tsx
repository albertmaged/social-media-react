import { Outlet } from "react-router-dom";

export default function AuthLayaout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* Left Section */}
      <div className="hidden lg:flex relative flex-col justify-between
                      overflow-hidden bg-[#101c38] text-white p-14">

        {/* Background Decoration */}
        <div className="absolute w-96 h-96 rounded-full
                        bg-blue-500/20 blur-3xl -top-20 -right-20" />

        <div className="absolute w-80 h-80 rounded-full
                        bg-purple-500/20 blur-3xl bottom-0 -left-20" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4
                          border-blue-400 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-blue-400" />
          </div>

          <h1 className="text-3xl font-bold">Circle.</h1>
        </div>

        {/* Main Content */}
        <div className="relative z-10">

          <span className="inline-block px-4 py-2 rounded-full
                           bg-white/10 text-blue-200 text-sm mb-6">
            Your social community
          </span>

          <h2 className="text-5xl xl:text-6xl font-bold
                         leading-tight mb-6">
            Life is better
            <br />
            <span className="text-blue-400">together.</span>
          </h2>

          <p className="text-slate-300 text-lg max-w-md leading-relaxed">
            Connect with friends, share your moments,
            and discover a community that feels like home.
          </p>

        </div>

        {/* Copyright */}
        <p className="relative z-10 text-slate-400 text-sm">
          © 2026 Circle. All rights reserved.
        </p>

      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center
                      bg-slate-50 min-h-screen p-6 sm:p-12">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <h1 className="lg:hidden text-3xl font-bold
                         text-blue-600 mb-10">
            Circle.
          </h1>

          <Outlet />

        </div>

      </div>

    </div>
  );
}