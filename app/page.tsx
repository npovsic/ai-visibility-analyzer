export default function Home() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col min-h-screen">
        <header className="flex justify-between items-center text-white p-4">
          <h1 className="text-sm font-bold">AI SEO Checker</h1>

          <div className="bg-zinc-900 rounded-full p-4"></div>
        </header>

        <main className="flex-1 min-h-0 grow flex flex-col items-center px-4 py-8">
          <h2 className="text-6xl font-bold text-center max-w-md mb-8">
            How well does AI know your Business?
          </h2>

          <p className="text-lg text-center max-w-md mb-8">
            AI SEO Checker is a tool that helps you check how well AI knows your
            business. Obviously.
          </p>

          <div className="input-container flex gap-2 w-full max-w-lg transition-all duration-200 shadow-sm shadow-blue-950 focus-within:ring-2 focus-within:ring-blue-950 bg-zinc-900 rounded-full">
            <input
              type="text"
              className="outline-none flex-1 min-w-0 text-lg text-white ps-8 py-6"
              placeholder="Enter your website's URL"
            />

            <button
              type="submit"
              className="bg-white text-zinc-950 m-3 px-6 py-4 rounded-full text-lg font-extrabold cursor-pointer"
            >
              Analyze Now
            </button>
          </div>
        </main>
      </div>

      <footer className="border-t border-zinc-800 text-white p-4">
        Footer
      </footer>
    </div>
  );
}
