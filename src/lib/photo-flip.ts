/** Flip when the viewport's reading line reaches two thirds of the photo block. */
export function shouldRevealSecondPhoto(top: number, height: number, viewportHeight: number) {
  return height > 0 && top + height * (2 / 3) <= viewportHeight / 2;
}