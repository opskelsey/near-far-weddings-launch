export function pageMeta(title: string, description: string) {
 return { meta: [{ title }, { name: 'description', content: description }, { name: 'robots', content: 'index, follow, max-image-preview:large' }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
