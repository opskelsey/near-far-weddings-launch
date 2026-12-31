const blogImageSets: Record<string, string> = {
  '/blog/images/engagement-ring-rose.jpg': [
    '/blog/images/engagement-ring-rose-480.jpg 480w',
    '/blog/images/engagement-ring-rose-800.jpg 800w',
    '/blog/images/engagement-ring-rose-1280.jpg 1280w',
    '/blog/images/engagement-ring-rose-1600.jpg 1600w',
  ].join(', '),
  '/blog/images/oxana-daeva-wedding-journal.jpg': [
    '/blog/images/oxana-daeva-wedding-journal-480.jpg 480w',
    '/blog/images/oxana-daeva-wedding-journal-800.jpg 800w',
    '/blog/images/oxana-daeva-wedding-journal-1280.jpg 1280w',
    '/blog/images/oxana-daeva-wedding-journal-1600.jpg 1600w',
  ].join(', '),
  '/blog/images/wedding-details.jpg': [
    '/blog/images/wedding-details-480.jpg 480w',
    '/blog/images/wedding-details-800.jpg 800w',
    '/blog/images/wedding-details-1280.jpg 1280w',
  ].join(', '),
};

export function blogImageSrcSet(image: string): string | undefined {
  return blogImageSets[image];
}
