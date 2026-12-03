import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
   <main>
        <section
          id="home"
          className="grid min-h-[calc(100vh-80px)] grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 py-16 md:px-16 lg:px-24"
        >
          <div className="flex flex-col items-start gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">
              Engineering & Technology
            </p>

            <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#142B40] md:text-5xl lg:text-6xl">
              Engineering solutions that move industries forward.
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-slate-600">
              Specialized engineering, technology, and project solutions
              built around complex challenges.
            </p>

            <a
              href="/about"
              className="mt-2 inline-flex items-center rounded-md bg-[#142B40] px-7 py-3 font-semibold text-white transition hover:bg-[#1E405C]"
            >
              Discover SGL
              <span className="ml-3">→</span>
            </a>
          </div>

          <div className="w-full">
            <img
              src="/images/background.jpg"
              alt="SGL engineering and industrial operations"
              className="h-[350px] w-full rounded-lg object-cover shadow-lg md:h-[500px]"
            />
          </div>
        </section>
      </main>
      </main>
    </>
  );
}

export default App;