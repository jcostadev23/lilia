import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/8 bg-black/40 mt-24">
      <div className="page-shell pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 mb-16">
          <div>
            <p className="font-display text-xl text-white mb-2">Lilia Makeup</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-accent mb-6">
              Estúdio de arte
            </p>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Arte, elegância e transformação. Cada pincelada é uma afirmação de
              beleza única.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/35 mb-6">
              Navegação
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="/"
                className="text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                Início
              </a>
              <a
                href="/users/works"
                className="text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                Portfólio
              </a>
              <a
                href="/users"
                className="text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                Sobre
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/35 mb-6">
              Contacto
            </p>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.facebook.com/liliadionisio.93"
                className="text-white/40 hover:text-white text-xl transition-colors duration-200"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com/lilia_dionisio25?igshid=ZDc4ODBmNjlmNQ=="
                className="text-white/40 hover:text-white text-xl transition-colors duration-200"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.tiktok.com/@liliapatrici4.93?_t=8dMPTqgMikN&_r=1"
                className="text-white/40 hover:text-white text-xl transition-colors duration-200"
              >
                <FaTiktok />
              </a>
              <a
                href="https://wa.me/351924486733?text=Para Fazer Marcação"
                className="text-white/40 hover:text-white text-xl transition-colors duration-200"
              >
                <FaWhatsapp />
              </a>
            </div>
            <a
              href="https://wa.me/351924486733?text=Para Fazer Marcação"
              className="btn-ghost text-[11px] uppercase tracking-[0.16em]"
            >
              Fazer Marcação
            </a>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © 2024 Lilia Makeup. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/30">
            Made by <span className="text-white/50">Jcostadev23</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
