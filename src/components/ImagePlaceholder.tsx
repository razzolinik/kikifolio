import { cn } from '@/lib/utils';

/** Shown while an image is missing. Never swap it for stock or generated images. */
const ImagePlaceholder = ({ name, className }: { name: string; className?: string }) => (
  <div
    className={cn(
      'flex items-center justify-center rounded-xl border border-dashed border-pink bg-pink-light p-8 text-center',
      className
    )}
  >
    <span className="font-display text-2xl text-charcoal text-balance">{name}</span>
  </div>
);

export default ImagePlaceholder;
