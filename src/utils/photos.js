/**
 * Photos Loader Utility
 * Uses Vite's eager import.meta.glob to load photos from src/assets/photos/
 * Matches allowed prefixes: hero, pool, watersports, cottage, dining, lawn, resort
 */

const rawModules = import.meta.glob('../assets/photos/**/*.png', { eager: true });

const ALLOWED_PREFIXES = ['hero', 'pool', 'watersports', 'cottage', 'dining', 'lawn', 'resort', 'bonfire'];

// Map of categorized photo objects: { id, name, prefix, url, isLandscape }
export const photos = [];
export const photosByPrefix = {
  hero: [],
  pool: [],
  watersports: [],
  cottage: [],
  dining: [],
  lawn: [],
  resort: [],
  bonfire: [],
};

// Process imported photo modules
Object.entries(rawModules).forEach(([path, mod]) => {
  const filename = path.split('/').pop();
  if (!filename) return;

  const matchedPrefix = ALLOWED_PREFIXES.find((prefix) =>
    filename.toLowerCase().startsWith(prefix)
  );

  if (!matchedPrefix) return; // Ignore un-matched files (e.g. SaveVid, Screenshots)

  const url = mod.default || mod;
  const photoObj = {
    id: filename,
    name: filename,
    prefix: matchedPrefix,
    url,
    // pool-1, hero, watersports-1, watersports-2 are known landscapes
    isLandscape:
      matchedPrefix === 'hero' ||
      filename.includes('pool-1') ||
      filename.includes('watersports-1') ||
      filename.includes('watersports-2'),
  };

  photos.push(photoObj);
  photosByPrefix[matchedPrefix].push(photoObj);
});

// Sort each prefix list naturally by filename
Object.keys(photosByPrefix).forEach((prefix) => {
  photosByPrefix[prefix].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
  );
});

// Fallback navy gradient image data URI if an asset is missing
export const FALLBACK_NAVY_GRADIENT =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%230d1b3e"/><stop offset="100%" stop-color="%231b3168"/></linearGradient></defs><rect width="800" height="600" fill="url(%23g)"/></svg>';

/**
 * Get hero photo (landscape)
 */
export function getHeroPhoto() {
  if (photosByPrefix.hero.length > 0) {
    return photosByPrefix.hero[0].url;
  }
  return FALLBACK_NAVY_GRADIENT;
}

/**
 * Get all photos matching a specific prefix
 */
export function getPhotosByPrefix(prefix) {
  const list = photosByPrefix[prefix] || [];
  return list.map((p) => p.url);
}

/**
 * Get single photo by prefix and index (defaults to index 0)
 */
export function getPhotoByPrefix(prefix, index = 0) {
  const list = photosByPrefix[prefix] || [];
  if (list.length > index) {
    return list[index].url;
  }
  return list[0]?.url || FALLBACK_NAVY_GRADIENT;
}

/**
 * Get all gallery photos (EXCLUDES hero)
 * Order: pool, watersports, cottage, dining, lawn, resort
 */
export function getGalleryPhotos() {
  const galleryOrder = ['pool', 'watersports', 'cottage', 'dining', 'lawn', 'resort', 'bonfire'];
  const galleryList = [];

  galleryOrder.forEach((prefix) => {
    (photosByPrefix[prefix] || []).forEach((photo) => {
      galleryList.push({
        id: photo.id,
        name: photo.name,
        prefix: photo.prefix,
        url: photo.url,
        isLandscape: photo.isLandscape,
      });
    });
  });

  return galleryList;
}
