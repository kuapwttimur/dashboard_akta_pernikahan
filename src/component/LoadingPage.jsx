import React from "react";

const LoadingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-slate-800">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>

      {/* Text Loading */}
      <p className="mt-6 text-lg font-semibold animate-pulse">
        Memuat data...
      </p>
    </div>
  );
};

export default LoadingPage;
