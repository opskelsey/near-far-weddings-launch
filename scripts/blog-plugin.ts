import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { parseBlogPost } from '../src/lib/blog-schema';

// Compile only front matter into the index. Full articles stay in separate lazy chunks.
export function blogMetadataPlugin(): Plugin {
  return {
    name: 'blog-metadata',
    enforce: 'pre',
    load(id) {
      if (!id.endsWith('.md?blog-meta')) return;
      const filename = id.slice(0, -'?blog-meta'.length);
      this.addWatchFile(filename);
      const { meta } = parseBlogPost(readFileSync(filename, 'utf8'), path.basename(filename, '.md'));
      if (!existsSync(path.resolve('public', meta.image.slice(1)))) throw new Error(`${filename}: image missing at public${meta.image}`);
      return `export default ${JSON.stringify(meta)};`;
    },
  };
}
