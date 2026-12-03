import Navbar from "./components/Navbar";
import PhotoCarousel from "./components/PhotoCarousel";
import ContactsSection from "./components/ContactsSection";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section
          id="home"
          className="grid min-h-[calc(100vh-80px)] grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 py-16 md:px-16 lg:px-24"
        >
          <div className="flex flex-col items-start gap-6">
            {/* <h1 className="max-w-xl text-3xl font-bold leading-tight text-[#142B40] md:text-4xl lg:text-5xl"> */}
            <h1 className="max-w-xl text-xl font-bold leading-tight text-[#142B40]">
              Exploring the Earth through advanced airborne geophysics
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-slate-600">
              Providing high-resolution airborne geophysical surveys for mineral
              and petroleum exploration, geological research, and environmental
              mapping worldwide since 1956.
            </p>

            <div className="mt-2 flex w-full items-center justify-center gap-4">
              <a
                href="/about"
                className="inline-flex items-center rounded-md bg-[#142B40] px-7 py-3 font-semibold text-white transition hover:bg-[#1E405C]"
              >
                Contact Us
                {/* <span className="ml-3">→</span> */}
              </a>

              <a
                href="/careers"
                className="inline-flex items-center rounded-md bg-[#142B40] px-7 py-3 font-semibold text-white transition hover:bg-[#1E405C]"
              >
                Join Our Team
                {/* <span className="ml-3">→</span> */}
              </a>
            </div>
          </div>

          <div className="w-full">
            <img
              src="SGL/public/images/aircraft.jpg"
              alt="SGL engineering and industrial operations"
              className="h-[350px] w-full rounded-lg object-cover shadow-lg md:h-[500px]"
            />
          </div>
        </section>

        <section
          id="services"
          className="bg-[#EAF3F8] px-8 py-24 md:px-16 lg:px-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col items-center text-center">
              <h2 className="mt-3 text-3xl font-bold text-[#4D8297] md:text-4xl">
                What We Do
              </h2>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
                Specialized airborne geophysical surveys providing valuable
                insights into the Earth's subsurface.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Gravity */}
              <div className="flex flex-col items-center rounded-xl border border-[#D5E4ED] border-t-4 border-t-[#4D8297] bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                {" "}
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#142B40] text-2xl text-white">
                  ◉
                </span>
                <h3 className="mb-3 text-xl font-bold text-[#142B40]">
                  Gravity Surveys
                </h3>
                <p className="leading-relaxed text-slate-600">
                  High-resolution airborne gravity measurements using SGL's
                  proprietary AIRGrav technology.
                </p>
              </div>

              {/* Magnetic */}
              <div className="flex flex-col items-center rounded-xl border border-[#D5E4ED] border-t-4 border-t-[#4D8297] bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                {" "}
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#142B40] text-2xl text-white">
                  ◈
                </span>
                <h3 className="mb-3 text-xl font-bold text-[#142B40]">
                  Magnetic Surveys
                </h3>
                <p className="leading-relaxed text-slate-600">
                  Magnetic total field and gradient measurements for geological
                  mapping and mineral exploration.
                </p>
              </div>

              {/* Electromagnetic */}
              <div className="flex flex-col items-center rounded-xl border border-[#D5E4ED] border-t-4 border-t-[#4D8297] bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                {" "}
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#142B40] text-2xl text-white">
                  ϟ
                </span>
                <h3 className="mb-3 text-xl font-bold text-[#142B40]">
                  Electromagnetic Surveys
                </h3>
                <p className="leading-relaxed text-slate-600">
                  Frequency-domain electromagnetic surveys to identify
                  variations in subsurface electrical conductivity.
                </p>
              </div>

              {/* Radiometric */}
              <div className="flex flex-col items-center rounded-xl border border-[#D5E4ED] border-t-4 border-t-[#4D8297] bg-white p-7 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                {" "}
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#142B40] text-2xl text-white">
                  ✳
                </span>
                <h3 className="mb-3 text-xl font-bold text-[#142B40]">
                  Radiometric Surveys
                </h3>
                <p className="leading-relaxed text-slate-600">
                  Gamma-ray spectrometry for geological mapping and
                  environmental radiation monitoring.
                </p>
              </div>
            </div>
          </div>
        </section>
        <PhotoCarousel />
        <ContactsSection />
      </main>
    </>
  );
}

export default App;
