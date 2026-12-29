type CardProps = {
  title: string;
  description: string;
};

export default function Card({
  title,
  description,
}: CardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="text-xl font-bold text-gray-800">
        {title}
      </h2>

      <p className="mt-2 text-gray-600">
        {description}
      </p>
    </div>
  );
}