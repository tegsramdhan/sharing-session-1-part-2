import { ImageGallery } from './ui/image-gallery';

interface GalleryProps {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export function Gallery({ activeIndex, setActiveIndex }: GalleryProps) {
  return (
    <div id="destinations">
      <ImageGallery activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
    </div>
  );
}


