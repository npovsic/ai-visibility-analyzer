export default function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-slate-900 p-4 rounded-md flex flex-col gap-8 ${className}`}
    >
      {children}
    </div>
  );
}
