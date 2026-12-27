import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Finds a supplied file by id, whatever its format. Server only: it reads
 * public/ while a page renders, so a new file shows up without a code change.
 */
export function findSupplied(
  folder: 'generated' | 'logos',
  id: string,
  extensions = ['webp', 'avif', 'jpg', 'jpeg', 'png']
): string | undefined {
  const extension = extensions.find(ext =>
    existsSync(
      join(
        /* turbopackIgnore: true */ process.cwd(),
        'public',
        'media',
        folder,
        id + '.' + ext
      )
    )
  );
  return extension && `/media/${folder}/${id}.${extension}`;
}
