import Analysis from "@/components/analysis";

export default function Home() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col min-h-screen">
        <header className="flex justify-between items-center text-white p-4">
          <h1 className="text-sm font-bold">AI Visibility Checker</h1>

          <div className="bg-zinc-900 rounded-full p-4"></div>
        </header>

        <main className="flex-1 min-h-0 grow flex flex-col items-center px-4 py-8">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold text-center max-w-2xl mb-8">
            How well does AI know your Business?
          </h2>

          <p className="text-lg text-center max-w-md mb-8">
            AI Visibility Checker is a tool that helps you check how well AI
            knows your business. Obviously.
          </p>

          <Analysis />
        </main>
      </div>

      <footer className="border-t border-zinc-800 bg-black text-white p-4 flex flex-col items-center gap-2">
        <p>Nejc Povšič, © {new Date().getFullYear()}</p>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/npovsic"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            GitHub
          </a>

          <p className="text-zinc-400">|</p>

          <a
            href="https://www.linkedin.com/in/nejc-povsic/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
