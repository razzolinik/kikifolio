import { cn } from '@/lib/utils';

/** Shown while a screenshot is missing: the kanji for "make". Never swap it for stock or generated images. */
const ImagePlaceholder = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={cn('overflow-hidden rounded-2xl bg-gradient-to-br from-pink via-crimson/70 to-wine', className)}
  >
    <span lang="ja" className="flex h-full items-center justify-center font-jp text-8xl leading-none text-cream/80">
      作
    </span>
  </div>
);

export default ImagePlaceholder;
