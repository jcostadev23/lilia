import Description from "@/app/components/Description";
import allData from "../../storage/allData";
import NeonCard from "@/app/components/card/neon-card";

export default function SelectedWork({ params }) {
  const selectedId = allData.find((item) => item.id == params.main);

  return (
    <div className="page-shell py-24">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[11px] uppercase tracking-[0.32em] text-accent mb-4 flex items-center justify-center gap-3">
          <span className="accent-line" />
          Look #{String(selectedId?.id ?? "").padStart(2, "0")}
          <span className="accent-line" />
        </p>
        <h1
          className="font-display text-white mb-6"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
        >
          {selectedId?.name}
        </h1>
        {selectedId?.description && (
          <Description description={selectedId.description} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {selectedId?.image2.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white overflow-hidden"
          >
            <img
              className="object-contain w-full aspect-[4/3]"
              src={item}
              alt={selectedId.name}
            />
          </div>
        ))}
      </div>

      <div className="pt-16">
        <a className="btn-ghost" href={`/users/works`}>
          Meus Trabalhos →
        </a>
      </div>
    </div>
  );
}
