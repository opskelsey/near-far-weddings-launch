import { describe, expect, it } from "vitest";
import { shouldRevealSecondPhoto } from "@/lib/photo-flip";

describe("About photo scroll reveal", () => {
  it("keeps the auditorium until the reading line reaches halfway of the block", () => {
    expect(shouldRevealSecondPhoto(101, 600, 800)).toBe(false);
    expect(shouldRevealSecondPhoto(100, 600, 800)).toBe(true);
    expect(shouldRevealSecondPhoto(99, 600, 800)).toBe(true);
  });

  it("uses the same proportion on phones and reverses when scrolling back up", () => {
    expect(shouldRevealSecondPhoto(225, 300, 750)).toBe(true);
    expect(shouldRevealSecondPhoto(226, 300, 750)).toBe(false);
  });

  it("does not reveal an unmeasured block", () => {
    expect(shouldRevealSecondPhoto(0, 0, 800)).toBe(false);
  });
});