function Navbar() {
  return (
    <nav className="
    sticky top-0 left-0 z-50 w-full
    bg-gradient-to-b
    from-[#050B12]/100
    via-[#0D1E2D]/85
    via-100%
    to-[#142B40]/0
    text-white
    ">
      <div className="flex w-full h-20 items-center justify-between px-8">
        <a href="/" className="text-3xl font-bold tracking-wider">
          SGL
        </a>

        <div className="flex items-center gap-10">
          <a href="#home" className="transition hover:text-sky-400">About US</a>
          <a href="#services" className="transition hover:text-sky-400">Services</a>
          <a href="#photos" className="transition hover:text-sky-400">Photos</a>
          <a href="/" className="transition hover:text-sky-400">News</a>
          <a href="#contact" className="transition hover:text-sky-400">Contact US</a>
          <a href="/" className="transition hover:text-sky-400">Careers</a>
          <a href="/" className="transition hover:text-sky-400">More</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;