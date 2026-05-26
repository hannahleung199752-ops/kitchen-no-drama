export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold">🍳 Kitchen No Drama</div>
        <div className="hidden gap-6 text-sm text-neutral-300 md:flex">
          <a>Guides</a>
          <a>AI Coach</a>
          <a>Popular Levels</a>
          <a>中文</a>
        </div>
      </nav>

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200">
          Overcooked Co-op Strategy Guide
        </div>

        <h1 className="max-w-4xl text-5xl font-black tracking-tight md:text-7xl">
          Stop yelling. Start coordinating.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
          Find the best roles, workflows, and teamwork strategy for every
          Overcooked level.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="/overcooked-2"
            className="rounded-2xl bg-red-500 px-8 py-4 font-semibold text-white hover:bg-red-400"
          >
            Find a Strategy
          </a>
          <button className="rounded-2xl border border-white/20 px-8 py-4 font-semibold text-white hover:bg-white/10">
            Try AI Coach
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-3">
        {[
          ["👥", "Team Roles", "Assign clear jobs for 1–4 players."],
          ["🧭", "Level Workflows", "Know what to do in the first 30 seconds."],
          ["🤖", "AI Problem Solver", "Explain your chaos and get a fix."],
        ].map(([icon, title, desc]) => (
          <div
            key={title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <div className="text-4xl">{icon}</div>
            <h2 className="mt-4 text-xl font-bold">{title}</h2>
            <p className="mt-2 text-neutral-400">{desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl font-bold">Popular Levels</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {["World 1-3", "World 3-2", "World 5-4"].map((level) => (
            <div
              key={level}
              className="rounded-3xl border border-yellow-300/20 bg-yellow-300/10 p-6"
            >
              <p className="text-sm text-yellow-200">Overcooked 2</p>
              <h3 className="mt-2 text-2xl font-bold">{level}</h3>
              <p className="mt-3 text-neutral-300">
                Recommended strategy, roles, and common mistakes.
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-8 py-8 text-center text-sm text-neutral-500">
        © 2026 Kitchen No Drama. Built for calmer kitchens.
      </footer>
    </main>
  );
}
