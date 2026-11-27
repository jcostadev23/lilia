import NeonCard from "../card/neon-card";
import ProfilePicture from "../Profilepic";

const MyBio = () => {
  return (
    <div className="page-shell py-20 flex flex-col gap-12">
      <div className="max-w-3xl mb-4">
        <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-4 flex items-center gap-3">
          <span className="accent-line" />
          Sobre
        </p>
        <h1
          className="font-display text-white"
          style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
        >
          A Artista
        </h1>
      </div>

      <NeonCard backgroundImage="/images/background_pic/pexel.jpg">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] items-start gap-10">
          <div>
            <ProfilePicture
              src="/images/lilia/personal1.jpg"
              alt="personal picture"
            />
          </div>
          <section>
            <h2 className="font-display text-2xl md:text-3xl text-white">
              Brilho Veranil: Maquiagem Simples e Original para Fins de Semana
              Radiantes
            </h2>
            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              Liberte sua beleza com uma maquiagem simples, mas incrivelmente
              original. Cores vibrantes e sutis brilham sob o sol do verão,
              realçando sua luminosidade natural. Desperte a vivacidade do fim
              de semana com uma maquiagem que captura a essência do verão em
              cada detalhe.
            </p>
          </section>
        </div>
      </NeonCard>
      <NeonCard backgroundImage="/images/background_pic/blashPink.jpg">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] items-start gap-10">
          <section className="order-2 lg:order-1">
            <h2 className="font-display text-2xl md:text-3xl text-white">
              Redefinindo Beleza: Descubra o Poder da Maquiagem em Nosso Mundo
              de Cores e Estilo
            </h2>
            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              <strong className="font-semibold text-white">LiliaMakup</strong>{" "}
              não é apenas um acessório de beleza; é uma afirmação. Delicie-se
              com a sensação luxuosa de seu design cuidadosamente elaborado,
              enquanto ele complementa a sua beleza natural e adiciona um toque
              de elegância à sua vida cotidiana.
            </p>
          </section>
          <div className="order-1 lg:order-2">
            <ProfilePicture
              src={"/images/lilia/wekend.jpg"}
              alt={"Lilia Dionisio"}
            />
          </div>
        </div>
      </NeonCard>
      <NeonCard backgroundImage="/images/background_pic/lapisBatton.jpg">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] items-start gap-10">
          <div>
            <ProfilePicture
              src="/images/lilia/happy.jpg"
              alt="personal picture"
            />
          </div>
          <section>
            <h2 className="font-display text-2xl md:text-3xl text-white">
              Brilho Veranil: Maquiagem Simples e Original para Fins de Semana
              Radiantes
            </h2>
            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              Liberte sua beleza com uma maquiagem simples, mas incrivelmente
              original. Cores vibrantes e sutis brilham sob o sol do verão,
              realçando sua luminosidade natural. Desperte a vivacidade do fim
              de semana com uma maquiagem que captura a essência do verão em
              cada detalhe.
            </p>
          </section>
        </div>
      </NeonCard>
      <NeonCard backgroundImage="/images/background_pic/section_bg.jpg">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] items-start gap-10">
          <section className="order-2 lg:order-1">
            <h2 className="font-display text-2xl md:text-3xl text-white">
              Redefinindo Beleza: Descubra o Poder da Maquiagem em Nosso Mundo
              de Cores e Estilo
            </h2>
            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              <strong className="font-semibold text-white">LiliaMakup</strong>{" "}
              não é apenas um acessório de beleza; é uma afirmação. Delicie-se
              com a sensação luxuosa de seu design cuidadosamente elaborado,
              enquanto ele complementa a sua beleza natural e adiciona um toque
              de elegância à sua vida cotidiana.
            </p>
          </section>
          <div className="order-1 lg:order-2">
            <ProfilePicture
              src={"/images/lilia/olhos.jpg"}
              alt={"Lilia Dionisio"}
            />
          </div>
        </div>
      </NeonCard>
      <div className="flex justify-start">
        <a className="btn-ghost" href={"/"}>
          Página Inicial
        </a>
      </div>
    </div>
  );
};

export default MyBio;
