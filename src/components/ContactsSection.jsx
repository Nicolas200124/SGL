
function ContactSection() {
  return (
    <section
      id="contact"
className="bg-gradient-to-br from-[#164E9A] via-[#123F7A] to-[#0D1E2D] px-8 py-24 md:px-16 lg:px-24"    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <span className="text-2xl font-semibold uppercase tracking-[0.2em] text-sky-200">
            Get In Touch
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

          {/* Head Office */}
          <div className="rounded-xl border border-white/20 bg-[#FFFFFF]/10 p-8 text-white shadow-lg backdrop-blur-sm text-center">
            <h3 className="mb-6 text-2xl font-bold">
              Head Office
            </h3>

            <p className="mb-6 leading-relaxed text-slate-300">
              Sander Geophysics Limited
              <br />
              260 Hunt Club Road
              <br />
              Ottawa, Ontario
              <br />
              K1V 1C1, Canada
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=260+Hunt+Club+Road+Ottawa+Ontario+K1V+1C1"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sky-300 transition hover:text-white"
            >
              Get Directions →
            </a>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="mb-2 text-sm uppercase tracking-wider text-slate-400">
                Telephone
              </p>

              <a
                href="tel:+16135219626"
                className="text-lg text-white transition hover:text-sky-300"
              >
                +1 613.521.9626
              </a>
            </div>
          </div>

          {/* Email Contacts */}
          <div className="rounded-xl border border-white/20 bg-[#FFFFFF]/10 p-8 text-white shadow-lg backdrop-blur-sm text-center">
            <h3 className="mb-6 text-2xl font-bold">
              Email Inquiries
            </h3>

            <div className="space-y-7">

              <div>
                <p className="mb-1 text-sm uppercase tracking-wider text-slate-400">
                  General Inquiries
                </p>
                <a
                  href="mailto:info@sgl.com"
                  className="text-lg text-sky-300 transition hover:text-white"
                >
                  info@sgl.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-sm uppercase tracking-wider text-slate-400">
                  Survey Inquiries
                </p>
                <a
                  href="mailto:surveys@sgl.com"
                  className="text-lg text-sky-300 transition hover:text-white"
                >
                  surveys@sgl.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-sm uppercase tracking-wider text-slate-400">
                  Career Opportunities
                </p>
                <a
                  href="mailto:careers@sgl.com"
                  className="text-lg text-sky-300 transition hover:text-white"
                >
                  careers@sgl.com
                </a>
              </div>

            </div>
          </div>

        </div>

        <p className="!mt-10 text-center text-sm text-slate-400">
          Sander Geophysics Limited · Ottawa, Canada
        </p>

      </div>
    </section>
  );
}

export default ContactSection;
