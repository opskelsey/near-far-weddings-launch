import { useEffect, useRef, useState } from "react";
import staffMeetingArena from "@/assets/staff_meeting-2.jpg";
import skydivers from "@/assets/skydivers-five-aircraft.jpg.asset.json";
import { shouldRevealSecondPhoto } from "@/lib/photo-flip";

export function ExperiencePhotoFlip() {
  const block = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const element = block.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      setFlipped(shouldRevealSecondPhoto(top, height, window.innerHeight));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={block} className="experience-figure experience-photo-flip" data-flipped={flipped}>
      <div className="experience-flip-inner">
        <figure className="experience-flip-face" aria-hidden={flipped}>
          <div className="experience-photo-frame">
            <img src={staffMeetingArena} alt="A crowded auditorium facing three large screens that read Welcome to Staff Meeting" width={1920} height={1280} loading="lazy" />
          </div>
          <figcaption className="hm-photo-caption">A room I know by heart. I led content and creative direction here for more than three dozen keynotes.</figcaption>
        </figure>
        <figure className="experience-flip-face experience-flip-back" aria-hidden={!flipped}>
          <div className="experience-photo-frame">
            <img src={skydivers.url} alt="Skydivers exiting synchronized aircraft above Skydive Arizona" width={1920} height={1160} loading="lazy" />
          </div>
          <figcaption className="hm-photo-caption">105 skydivers exit five synchronized aircraft to build a world record formation at Skydive Arizona.</figcaption>
        </figure>
      </div>
    </div>
  );
}