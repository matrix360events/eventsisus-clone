export default function PageHead({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 sm:pt-14">
      <h1 className="display-xl text-5xl sm:text-7xl max-w-4xl">{title}</h1>
      {intro && <p className="mt-4 text-muted text-lg sm:text-xl max-w-2xl leading-relaxed">{intro}</p>}
      {children}
    </div>
  );
}
