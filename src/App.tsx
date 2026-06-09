function App() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navbar */}
      <header className="p-8 flex justify-between items-center border-b border-gray-100">
        <div className="font-bold text-2xl tracking-tighter">VECTR</div>
        <nav className="flex gap-8 text-sm uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-gray-500">
            Industries
          </a>
          <a href="#" className="hover:text-gray-500">
            Mission
          </a>
          <button className="bg-black text-white px-6 py-2 hover:bg-gray-800 transition">
            Request Crews
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="px-8 mt-24">
        <h1 className="text-7xl font-medium max-w-3xl leading-[1.1] tracking-tight">
          The New Standard in Staffing
        </h1>
        <p className="mt-8 text-xl text-gray-600 max-w-xl leading-relaxed">
          AI driven speed. Expert curation. We mobilize verified crews to
          protect your schedule and your bottom line in high-consequence
          environments.
        </p>

        {/* Process Section (The 01-04 list) */}
        <section className="mt-32 space-y-2">
          {[
            {
              n: "01",
              t: "Activation, simplified",
              d: "One call triggers mobilization.",
            },
            {
              n: "02",
              t: "Cleared to count",
              d: "Zero-fail compliance model.",
            },
            {
              n: "03",
              t: "Proven field match",
              d: "Crews engineered for endurance.",
            },
            { n: "04", t: "Seamless arrival", d: "Last-mile coordination." },
          ].map((item, i) => (
            <div
              key={i}
              className="border-b border-gray-200 py-10 flex gap-12 group hover:bg-gray-50 transition-colors px-4"
            >
              <span className="text-5xl font-light text-gray-300 group-hover:text-black transition-colors">
                {item.n}
              </span>
              <div>
                <h3 className="text-2xl font-medium">{item.t}</h3>
                <p className="text-gray-600 mt-2">{item.d}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
export default App;
