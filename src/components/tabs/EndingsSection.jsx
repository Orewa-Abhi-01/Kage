import { ENDINGS } from "../../data/storyData";

const EndingsSection = () => (
  <section className="endings w-full py-16 bg-[#050509] text-white">
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-['FontSix'] mb-8">
        Three Paths of Fate
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {ENDINGS.map((e) => (
          <div
            key={e.id}
            className="ending-card bg-white/5 border border-white/10 rounded-xl p-4"
          >
            <h3 className="text-lg font-['FontSix'] mb-2">{e.title}</h3>
            <p className="text-xs text-gray-300">{e.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EndingsSection;
