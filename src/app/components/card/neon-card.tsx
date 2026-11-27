type Props = {
  children: React.ReactNode;
  backgroundImage?: string;
};

const NeonCard: React.FC<Props> = ({ children, backgroundImage }) => {
  return (
    <div
      className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden h-full flex flex-col"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      {backgroundImage && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(12,11,11,0.9) 0%, rgba(12,11,11,0.72) 50%, rgba(12,11,11,0.9) 100%)",
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default NeonCard;
