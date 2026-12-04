import Navbar from "./components/Navbar";
import PhotoCarousel from "./components/PhotoCarousel";
import ContactsSection from "./components/ContactsSection";
import ServicesSection from "./components/ServiceSection";
import NoticeBanner from "./components/NoticeBanner";
import "./App.css";


function App() {
  return (
    <>

    <NoticeBanner />
      <Navbar />

      <main>
        <section
          id="home"
          className="grid min-h-[calc(100vh-80px)] grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 py-16 md:px-16 lg:px-24"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            {/* <h1 className="max-w-xl text-3xl font-bold leading-tight text-[#142B40] md:text-4xl lg:text-5xl"> */}
            <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#142B40]">
              Exploring the Earth through advanced airborne geophysics
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-slate-600">
              Providing high-resolution airborne geophysical surveys for mineral
              and petroleum exploration, geological research, and environmental
              mapping worldwide since 1956.
            </p>              <p className="max-w-lg text-lg leading-relaxed text-slate-600">
  {`${import.meta.env.BASE_URL}/images/aircraft.jpg`}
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
              src={`${import.meta.env.BASE_URL}/images/aircraft.jpg`}
              alt="SGL engineering and industrial operations"
              className="h-[350px] w-full rounded-lg object-cover shadow-lg md:h-[500px]"
            />
          </div>
        </section>

        <ServicesSection/>
        <PhotoCarousel />
        <ContactsSection />
      </main>
    </>
  );
}

export default App;
