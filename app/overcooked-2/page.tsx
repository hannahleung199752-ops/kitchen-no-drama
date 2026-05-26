const worlds = [
    {
      name: "World 1",
      levels: [
        {
          name: "Level 1-1",
          href: "/overcooked-2/world-1/level-1",
          difficulty: "Easy",
          focus: "Basic roles",
        },
      ],
    },
  ];
  
  export default function OvercookedTwoPage() {
    return (
      <main className="min-h-screen bg-neutral-950 px-6 py-10 text-white">
        <a href="/" className="text-sm text-red-300 hover:text-red-200">
          ← Back to Home
        </a>
  
        <section className="mx-auto mt-10 max-w-6xl">
          <p className="text-sm font-semibold text-red-300">Game Guide</p>
  
          <h1 className="mt-3 text-5xl font-black">Overcooked 2</h1>
  
          <p className="mt-5 max-w-3xl text-lg text-neutral-300">
            Browse level strategies, recommended roles, workflows, and common
            mistakes for Overcooked 2.
          </p>
  
          <div className="mt-10 space-y-10">
            {worlds.map((world) => (
              <section key={world.name}>
                <h2 className="text-3xl font-bold">{world.name}</h2>
  
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {world.levels.map((level) => (
                    <a
                      key={level.name}
                      href={level.href}
                      className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-red-300/50 hover:bg-white/10"
                    >
                      <p className="text-sm text-red-300">{level.difficulty}</p>
                      <h3 className="mt-2 text-2xl font-bold">{level.name}</h3>
                      <p className="mt-3 text-neutral-300">{level.focus}</p>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>
    );
  }
  