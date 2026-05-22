function Loading() {
  return (
    <div className="flex flex-col items-center mt-10">

      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

      <p className="text-2xl font-bold text-blue-600 mt-4">
        Analyzing Resume...
      </p>

    </div>
  );
}

export default Loading;