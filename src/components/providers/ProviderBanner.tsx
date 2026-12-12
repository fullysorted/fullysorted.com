import { FittedImage } from './FittedImage';
import { DEFAULT_FOCUS, normalizeFocus, resolveBanner } from '@/lib/provider-images';

/**
 * The wide slot. The shop's own photo, cropped around the point they tapped
 * (a logo uploaded here is shown whole instead; see FittedImage);
 * failing that the first gallery photo; failing that the trade's stock photo,
 * which only older rows can reach.
 */
export function ProviderBanner({
  name,
  avatarUrl,
  gallery,
  category,
  focus,
  sizes,
  priority = false,
  className = '',
}: {
  name: string;
  avatarUrl?: string | null;
  gallery?: { url: string }[] | null;
  category?: string | null;
  focus?: string | null;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { src, own } = resolveBanner({ avatarUrl, gallery, category });
  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
      <FittedImage
        src={src}
        alt={own ? `${name}, work photo` : ''}
        preload={priority}
        sizes={sizes}
        focus={(own && avatarUrl && normalizeFocus(focus)) || null}
        fallbackFocus={DEFAULT_FOCUS}
      />
    </div>
  );
}
