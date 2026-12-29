type CardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function Card({
  icon,
  title,
  description,
}: CardProps) {
  return (
    <article className="rounded-2xl border border-slate-700 bg-slate-800 p-6">
      <span className="text-4xl">{icon}</span>

      <h3 className="mt-4 text-xl font-bold text-blue-300">
        {title}
      </h3>

      <p className="mt-3 leading-relaxed text-slate-300">
        {description}
      </p>
    </article>
  );
}