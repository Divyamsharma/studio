import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

const imageMap = new Map(placeholderImages.map((img) => [img.id, img]));

export function getPlaceholderImage(id: string): ImagePlaceholder {
  const image = imageMap.get(id);
  if (!image) {
    return {
      id: 'fallback',
      description: 'Fallback image',
      imageUrl: `https://picsum.photos/seed/${id}/800/600`,
      imageHint: 'placeholder',
    };
  }
  return image;
}
