import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  priority?: boolean;
}

const ProfilePicture: React.FC<Props> = ({ src, alt, priority = false }) => {
  return (
    <div className="relative w-full max-w-[380px] mx-auto aspect-[4/3] overflow-hidden rounded-2xl border border-white/8 bg-[#121111]">
      <Image
        className="object-contain object-center"
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 380px"
        priority={priority}
      />
    </div>
  );
};
export default ProfilePicture;
