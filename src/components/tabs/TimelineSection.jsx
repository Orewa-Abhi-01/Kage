import { STORY_TIMELINE } from "../../data/storyData";

const TimelineSection = () => (
  <section className="timeline w-full py-16 bg-black text-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-['FontSix'] mb-10">
        The Fall of Yorukami
      </h2>

      <div className="flex overflow-x-auto gap-6 pb-4">
        {STORY_TIMELINE.map((step) => (
          <div
            key={step.id}
            className="min-w-[260px] bg-white/5 border border-white/10 rounded-xl p-4"
          >
            {step.image && (
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-32 object-cover mb-3 rounded-lg"
              />
            )}
            <h3 className="text-lg font-['FontSix'] mb-1">
              {step.id}. {step.title}
            </h3>
            <p className="text-sm text-gray-300">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TimelineSection;
