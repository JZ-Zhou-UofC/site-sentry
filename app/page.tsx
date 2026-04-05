// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      {/* Subtle Professional Background */}
      <div className="absolute inset-0 -z-10 bg-black">
        {/* Grid */}
        <div className="absolute inset-0 
    bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]
    bg-[size:60px_60px]"
        />

        {/* Soft top fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 to-transparent" />
      </div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <h1 className="text-xl font-semibold tracking-tight">Site Sentry</h1>
        <div className="space-x-6 text-sm text-gray-300">
          <Link href="#features">Features</Link>
          <Link href="#demo">Demo</Link>
          <Link href="#contact">Contact</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 py-24 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold leading-tight tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          AI Safety Helmet
        </h2>
        <p className="mt-6 text-gray-400 text-lg">
          Real-time hazard detection with intelligent alerts for safer worksites.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <button className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/40 active:scale-[0.98]">
            Request Demo
          </button>
          <button className="border border-gray-700 hover:border-gray-500 px-6 py-3 rounded-xl text-sm">
            Learn More
          </button>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="px-8 py-20 max-w-5xl mx-auto">
        <h3 className="text-2xl font-semibold mb-6">Product Demo</h3>
        <video
          controls
          className="w-full h-[420px] object-cover rounded-2xl border border-gray-800"
        >
          <source src="/video/demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-20 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Real-Time Alerts",
            desc: "AI vision detects hazards instantly, even outside your field of view.",
          },
          {
            title: "Smart Alerts",
            desc: "Audio and visual alerts before danger occurs.",
          },
          {
            title: "Seamless Integration",
            desc: "Fits into existing safety workflows.",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h4 className="text-lg font-medium">{f.title}</h4>
            <p className="mt-3 text-gray-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Image Section */}
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold mb-8">Product Preview</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <img
              key={i}
              src={`/images/helmet${i}.png`}
              className="h-64 w-full object-cover rounded-2xl border border-gray-800"
              alt={`Helmet ${i}`}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-20 text-center">
        <h3 className="text-3xl font-semibold">Improve Worksite Safety</h3>
        <p className="mt-4 text-gray-400">
          Deploy AI-powered helmets and reduce risk today.
        </p>
        <button className="mt-6 bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl text-sm font-medium">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="px-8 py-10 text-center text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} Site Sentry
      </footer>
    </main>
  );
}
