import { cn } from "@/lib/utils";

const MainSections = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <section className={cn("glass-card rounded-2xl p-10 md:p-12", className)}>
      {children}
    </section>
  );
};

export default MainSections;
