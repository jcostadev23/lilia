import { cn } from "@/lib/utils";

const MainCard = ({
  children,
  className,
  reverse = false,
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}) => {
  return (
    <div
      className={cn(
        "page-shell grid grid-cols-1 gap-12 items-start",
        reverse
          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]"
          : "lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default MainCard;
