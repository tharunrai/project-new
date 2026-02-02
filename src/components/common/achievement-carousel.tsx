import { achievements } from "@/lib/achievements-data";
import AchievementCard from "./achievement-card";

export default function AchievementCarousel() {
  return (
    <div className="overflow-hidden py-8">

      <div className="flex gap-8 animate-scroll">

        {/* duplicate list for infinite effect */}
        {[...achievements, ...achievements].map((item, index) => (
          <AchievementCard key={index} {...item} />
        ))}

      </div>

    </div>
  );
}
