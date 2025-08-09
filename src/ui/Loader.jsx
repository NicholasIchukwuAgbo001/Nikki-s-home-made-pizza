function Loader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-200/20 backdrop-blur-sm">

      <div className="w-12 h-12 border-4 border-orange-400 border-t-transparent rounded-full animate-spin"></div>

      <p className="mt-4 text-lg font-semibold text-orange-700">
        Welcome to Nikki&apos;s Home Made
      </p>
    </div>
  );
}

export default Loader;
