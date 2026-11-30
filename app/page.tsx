export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-cream">
      <div className="max-w-xl text-center space-y-6">
        <span className="text-xs uppercase tracking-widest text-teal font-semibold">Cozy Café</span>
        <h1 className="text-4xl md:text-5xl font-bold text-earth tracking-tight">Little Treat</h1>
        <p className="text-earth/80 text-lg">Freshly brewed coffee, artisanal pastries, and a warm place to unwind.</p>
        <div className="pt-4 flex justify-center gap-4">
          <a href="#menu" className="bg-teal text-white px-6 py-3 rounded-lg font-medium hover:bg-[#0d665e] transition-colors">
            View Menu
          </a>
        </div>
      </div>
    </main>
  );
}
