export default function LevelOnePage() {
    return (
      <main className="min-h-screen bg-neutral-950 px-6 py-10 text-white">
        <a href="/" className="text-sm text-red-300 hover:text-red-200">
          ← Back to Home
        </a>
  
        <section className="mx-auto mt-10 max-w-5xl">
          <p className="text-sm font-semibold text-red-300">Overcooked 2 · World 1-1</p>
  
          <h1 className="mt-3 text-5xl font-black">
            World 1-1 Strategy Guide
          </h1>
  
          <p className="mt-5 max-w-3xl text-lg text-neutral-300">
            A beginner-friendly level focused on basic chopping, cooking, plating,
            and serving. The key is to keep one player preparing ingredients while
            the other handles cooking and delivery.
          </p>
  
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-neutral-400">Difficulty</p>
              <p className="mt-2 text-2xl font-bold">Easy</p>
            </div>
  
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-neutral-400">Best Players</p>
              <p className="mt-2 text-2xl font-bold">2–4</p>
            </div>
  
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-neutral-400">Main Focus</p>
              <p className="mt-2 text-2xl font-bold">Clear roles</p>
            </div>
          </div>
  
          <section className="mt-12 rounded-3xl border border-red-400/20 bg-red-500/10 p-8">
            <h2 className="text-3xl font-bold">Recommended Roles</h2>
  
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold">Player 1: Prep Cook</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">
                  <li>Chop ingredients continuously.</li>
                  <li>Keep the cooking area supplied.</li>
                  <li>Avoid running across the kitchen too often.</li>
                </ul>
              </div>
  
              <div>
                <h3 className="text-xl font-bold">Player 2: Cook & Server</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-300">
                  <li>Cook soups in order.</li>
                  <li>Plate finished dishes quickly.</li>
                  <li>Deliver meals and return plates.</li>
                </ul>
              </div>
            </div>
          </section>
  
          <section className="mt-12">
            <h2 className="text-3xl font-bold">Opening Workflow</h2>
  
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-neutral-300">
              <li>Start by chopping the first two ingredients immediately.</li>
              <li>Keep one pot active at all times.</li>
              <li>Do not let both players leave their station at the same time.</li>
              <li>Serve simple orders first to build momentum.</li>
              <li>Wash and return plates before the kitchen gets crowded.</li>
            </ol>
          </section>
  
          <section className="mt-12">
            <h2 className="text-3xl font-bold">Common Mistakes</h2>
  
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                "Both players chopping while pots are empty.",
                "One player trying to do every task.",
                "Forgetting plates until the last minute.",
              ].map((mistake) => (
                <div
                  key={mistake}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 text-neutral-300"
                >
                  {mistake}
                </div>
              ))}
            </div>
          </section>
        </section>
      </main>
    );
  }
  