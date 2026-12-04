
import { useState } from "react";

const photos = [
  {
    src: "aircraft.jpg",
    title: "Our Aircraft",
    description: "Specialized airborne survey platforms",
  },
  {
    src: "aircraft2.jpg",
    title: "Survey Operations",
    description: "Advanced airborne geophysical surveys",
  },
  {
    src: "equipment.jpg",
    title: "Our Technology",
    description: "Precision geophysical instrumentation",
  },
  {
    src: "fieldwork.jpg",
    title: "Field Operations",
    description: "Supporting exploration around the world",
  },
];

function PhotoCarousel() {
  const [current, setCurrent] = useState(0);

  const previous = () => {
    setCurrent((current - 1 + photos.length) % photos.length);
  };

  const next = () => {
    setCurrent((current + 1) % photos.length);
  };

  const photo = photos[current];

  return (
    <section id="photos" className="bg-[#142B40] px-8 py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <span className="text-4xl font-semibold uppercase tracking-widest text-sky-200">
            Explore SGL
          </span>
        </div>

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={`${import.meta.env.BASE_URL}images/${photo.src}`}
              alt={photo.title}
              className="h-[280px] w-full object-cover sm:h-[400px] md:h-[500px]"
            />

            <div className="bg-[#0D1E2D] p-6">
              <h3 className="text-2xl font-bold text-white">
                {photo.title}
              </h3>
              <p className="mt-2 text-slate-300">
                {photo.description}
              </p>
            </div>
          </div>

          <button
            onClick={previous}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#142B40]/90 p-3 text-white shadow-lg transition hover:bg-sky-600"
          >
            &#10094;
          </button>

          <button
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#142B40]/90 p-3 text-white shadow-lg transition hover:bg-sky-600"
          >
            &#10095;
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Show photo ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-sky-400"
                  : "w-2.5 bg-slate-500 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default PhotoCarousel;
