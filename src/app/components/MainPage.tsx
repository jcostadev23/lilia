import MainCard from "./card/main-card";
import ProfilePicture from "./Profilepic";
import MainSections from "./sections/main-sections";

const MainPage = () => {
  return (
    <main className="relative overflow-hidden">
      <div
        className="orb orb--pink w-[520px] h-[520px]"
        style={{ top: "-180px", left: "-160px" }}
      />
      <div
        className="orb orb--purple w-[380px] h-[380px]"
        style={{ top: "160px", right: "-140px" }}
      />

      <section className="relative page-shell pt-24 pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] gap-12 items-start">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-6 flex items-center gap-3">
            <span className="accent-line" />
            Atelier Lilia Makeup
          </p>
          <h1
            className="font-display leading-[1.08] mb-8"
            style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}
          >
            <span className="block text-white">Redefinindo</span>
            <span className="block text-gradient">Beleza</span>
            <span className="block text-white">com Arte</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-lg mb-12">
            LiliaMakup não é apenas um acessório de beleza — é uma afirmação.
            Cada pincelada amplifica sua essência e transforma o cotidiano em um
            ritual radiante.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/users/works" className="btn-primary">
              Ver Portfólio
            </a>
            <a href="/users" className="btn-ghost">
              Sobre a Artista
            </a>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <ProfilePicture
            src="/images/lilia/main.jpg"
            alt="Lilia Dionísio"
            priority
          />
        </div>
      </section>

      <div className="border-y border-white/8">
        <div className="page-shell py-12 grid grid-cols-3 divide-x divide-white/8">
          {(
            [
              { value: "500+", label: "Clientes" },
              { value: "5 Anos", label: "De Experiência" },
              { value: "100%", label: "Satisfação" },
            ] as const
          ).map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 px-4"
            >
              <span className="font-display text-2xl text-white">
                {s.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <MainCard className="py-20">
        <div className="flex items-center justify-center">
          <ProfilePicture
            src="/images/background_pic/my_background.jpg"
            alt="perfumes e pincéis espalhados"
          />
        </div>
        <MainSections>
          <h2 className="font-display text-2xl md:text-3xl text-white">
            Essência desvelada em cada pincelada luminosa.
          </h2>
          <p className="text-white/70 mt-6 text-lg leading-relaxed">
            Em um universo de cores e aromas, a beleza se revela com sutileza. O
            toque preciso do pincel realça a autenticidade, enquanto o perfume
            dança no ar como uma assinatura invisível. Cada detalhe é um convite
            para viver a beleza como experiência sensorial.
          </p>
        </MainSections>
      </MainCard>

      <MainCard reverse className="pb-20">
        <MainSections className="order-2 lg:order-1">
          <h2 className="font-display text-2xl md:text-3xl text-white">
            Paleta de cores que transforma movimento em emoção.
          </h2>
          <p className="text-white/70 mt-6 text-lg leading-relaxed">
            Tons suaves e vibrantes se encontram para inspirar a sua
            criatividade. Cada cor conta uma história, cada brilho é uma
            extensão da sua voz. Aqui, a maquiagem vira linguagem e a expressão
            ganha intensidade.
          </p>
        </MainSections>
        <div className="flex items-center justify-center order-1 lg:order-2">
          <ProfilePicture
            src="/images/background_pic/colorPalete.jpg"
            alt="paleta de cores"
          />
        </div>
      </MainCard>

      <MainCard className="pb-20">
        <div className="flex items-center justify-center">
          <ProfilePicture
            src="/images/background_pic/lapisBatton.jpg"
            alt="lapis e battons"
          />
        </div>
        <MainSections>
          <h2 className="font-display text-2xl md:text-3xl text-white">
            Traços de elegância com precisão e equilíbrio.
          </h2>
          <p className="text-white/70 mt-6 text-lg leading-relaxed">
            Cada detalhe reflete confiança e personalidade. Dos olhos
            contornados com precisão aos lábios marcados por tons vibrantes, a
            sua beleza se torna uma obra-prima em constante evolução.
          </p>
        </MainSections>
      </MainCard>
    </main>
  );
};

export default MainPage;
