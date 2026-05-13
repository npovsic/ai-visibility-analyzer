export default function Results() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Search & Analysis Results
      </h2>

      <p>See how your website is doing in the eyes of AI.</p>

      <div className="bg-zinc-900 p-4 rounded-md mt-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-white uppercase font-bold">
            Visibility score
          </p>

          <p className="text-3xl font-bold">0%</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-zinc-900 p-4 rounded-md">
          <p className="text-sm text-white uppercase font-bold">
            Mentioned brands
          </p>
        </div>

        <div className="bg-zinc-900 p-4 rounded-md">
          <p className="text-sm text-white uppercase font-bold">
            Top 10 sources
          </p>
        </div>
      </div>
    </div>
  );
}
