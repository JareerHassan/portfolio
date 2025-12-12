import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const BackgroundImage = () => {
  const bgImage = PlaceHolderImages.find((img) => img.id === 'background');

  if (!bgImage) return null;

  return (
    <>
      <Image
        src={bgImage.imageUrl}
        alt={bgImage.description}
        fill
        className="object-cover"
        quality={100}
        priority
        data-ai-hint={bgImage.imageHint}
      />
      <div className="absolute inset-0 bg-black/60 z-0" />
    </>
  );
};

export default BackgroundImage;
