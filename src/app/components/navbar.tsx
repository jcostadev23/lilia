import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0c0b0b]/85 backdrop-blur-xl border-b border-white/8">
      <div className="page-shell py-8 flex flex-wrap items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-3 shrink-0">
          <Image
            className="rounded-full border border-white/10"
            src="/images/logo.jpg"
            alt="logo"
            height={40}
            width={40}
          />
          <div>
            <p className="font-display text-sm text-white tracking-widest uppercase">
              Lilia Makeup
            </p>
            <p className="text-[9px] uppercase tracking-[0.28em] text-accent/70">
              Artistry Studio
            </p>
          </div>
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          <a
            href="/"
            className="text-[11px] uppercase tracking-[0.22em] text-white/50 hover:text-white transition-colors duration-200"
          >
            Início
          </a>
          <a
            href="/users/works"
            className="text-[11px] uppercase tracking-[0.22em] text-white/50 hover:text-white transition-colors duration-200"
          >
            Portfólio
          </a>
          <a
            href="/users"
            className="text-[11px] uppercase tracking-[0.22em] text-white/50 hover:text-white transition-colors duration-200"
          >
            Sobre
          </a>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-row gap-4 text-white/45 text-lg">
            <a
              className="hover:text-white transition-colors duration-200"
              href="https://www.facebook.com/liliadionisio.93"
            >
              <FaFacebook />
            </a>
            <a
              className="hover:text-white transition-colors duration-200"
              href="https://instagram.com/lilia_dionisio25?igshid=ZDc4ODBmNjlmNQ=="
            >
              <FaInstagram />
            </a>
            <a
              className="hover:text-white transition-colors duration-200"
              href="https://www.tiktok.com/@liliapatrici4.93?_t=8dMPTqgMikN&_r=1"
            >
              <FaTiktok />
            </a>
            <a
              className="hover:text-white transition-colors duration-200"
              href="https://wa.me/351924486733?text=Para Fazer Marcação"
            >
              <FaWhatsapp />
            </a>
          </div>
          <a
            href="https://wa.me/351924486733?text=Para Fazer Marcação"
            className="hidden md:block text-[11px] uppercase tracking-[0.16em] px-8 py-3 rounded-full bg-[#e8ddd6] text-[#1c1614] font-semibold hover:bg-[#f3eee9] transition-colors duration-200"
          >
            Reservar
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
