import { Button } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col
                    items-center justify-center bg-slate-50
                    overflow-hidden px-6 py-12"
    >
      {/* Background Decoration */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96
                      rounded-full bg-blue-200/40 blur-3xl"
      />

      <div
        className="absolute -bottom-32 -left-32 w-96 h-96
                      rounded-full bg-indigo-200/40 blur-3xl"
      />

      <div className="relative z-10 text-center max-w-xl">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-10">
          <div
            className="w-10 h-10 rounded-full border-4
                          border-blue-600 flex items-center
                          justify-center"
          >
            <div className="w-3 h-3 rounded-full bg-blue-600" />
          </div>

          <span className="text-3xl font-bold text-[#101c38]">Circle.</span>
        </Link>

        {/* Error Number */}
        <div
          className="relative flex items-center justify-center
                        font-extrabold text-[120px] sm:text-[180px]
                        leading-none tracking-tighter mb-6"
        >
          <span className="text-[#101c38]">4</span>

          <span className="text-blue-600">0</span>

          <span className="text-[#101c38]">4</span>
        </div>

        {/* Error Title */}
        <h1
          className="text-3xl sm:text-4xl font-bold
                       text-[#101c38] mb-4"
        >
          Oops! Page not found.
        </h1>

        {/* Description */}
        <p className="text-slate-500 text-lg mb-3">
          Looks like you've wandered outside your Circle.
        </p>

        <p className="text-slate-400 mb-10">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row
                        items-center justify-center gap-4"
        >
          <Button
            onPress={() => navigate("/auth/signin")}
            color="primary"
            size="lg"
            className="w-full sm:w-auto font-semibold px-8"
          >
            Back to Sign In
          </Button>

          <Button
            variant="bordered"
            size="lg"
            onPress={() => navigate("/auth/signup")}
            className="w-full sm:w-auto font-semibold px-8"
          >
            Back to Sign up
          </Button>
        </div>
      </div>

      <p className="mt-16 text-sm text-slate-400">
        © 2026 Circle. All rights reserved.
      </p>
    </div>
  );
}
