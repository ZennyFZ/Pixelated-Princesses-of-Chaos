import { Crown } from "lucide-react";
import { milestones } from "./data";
import { SectionHeading } from "./section-heading";

export function StorySection() {
  return (
    <section
      className="section story-section"
      id="story"
      aria-labelledby="story-title"
    >
      <SectionHeading
        eyebrow="A very short history"
        title="The chaos so far."
        titleId="story-title"
        trailing={<Crown aria-hidden="true" size={28} strokeWidth={1.5} />}
      />

      <ol className="milestone-list">
        {milestones.map((milestone) => (
          <li key={milestone.date}>
            <time dateTime={milestone.dateTime}>{milestone.date}</time>
            <div>
              <h3>{milestone.title}</h3>
              <p>{milestone.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
