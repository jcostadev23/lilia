import Image from "next/image";
import allData from "../storage/allData";

const WorkPicture = () => {
  return (
    <div className="page-shell py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-4 flex items-center justify-center gap-3">
          <span className="accent-line" />
          Galeria
          <span className="accent-line" />
        </p>
        <h1
          className="font-display text-white mb-6"
          style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
        >
          Portfólio
        </h1>
        <p className="text-white/70 text-lg leading-relaxed">
          Cada look conta uma história de transformação, arte e expressão
          singular.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {allData.map((data) => (
          <a key={data.id} href={`/users/${data.id}`} className="group block">
            <div className="relative overflow-hidden rounded-2xl border border-white">
              <div className="relative overflow-hidden aspect-[4/3]">
                <Image
                  className="object-contain object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  src={data.image1}
                  alt={`${data.name} makeup`}
                  fill
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(12,11,11,0.88) 0%, rgba(12,11,11,0.15) 45%, transparent 70%)",
                  }}
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-lg text-white">
                      {data.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent/80 mt-2">
                      Look #{String(data.id).padStart(2, "0")}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 text-sm group-hover:border-white/40 group-hover:text-white transition-colors duration-200">
                    →
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default WorkPicture;
