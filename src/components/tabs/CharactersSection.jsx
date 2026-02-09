import { CHARACTERS } from "../../data/storyData";

const CharactersSection = () => (
  <section className="characters w-full py-16 bg-[#050509] text-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-['FontSix'] mb-10">
        Characters
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {CHARACTERS.map((c) => (
          <div
            key={c.id}
            className="character-card bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-['FontSix'] mb-1">{c.name}</h3>
              <p className="text-xs text-red-400 mb-2">{c.line}</p>
              <p className="text-sm text-gray-300">{c.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CharactersSection;
