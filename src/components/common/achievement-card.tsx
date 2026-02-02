type Props = {
  image: string;
  title: string;
  description: string[];
};

export default function AchievementCard({ image, title, description }: Props) {
  return (
    <div className="relative w-72 h-72 shrink-0 rounded-xl overflow-hidden shadow-lg group cursor-pointer">

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition p-4 flex flex-col justify-end text-white">

        <h3 className="font-semibold text-lg mb-2">{title}</h3>

        <ul className="text-xs space-y-1">
          {description.map((item, index) => (
            <li key={index}>• {item}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}
