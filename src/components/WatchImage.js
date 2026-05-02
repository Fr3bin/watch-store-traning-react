import { useEffect, useState } from 'react';
import { Image } from 'react-native';

/** Known-good image if a URL ever stops working */
const FALLBACK_URI =
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80';

/**
 * Remote watch photo with stable layout and a single fallback on load error.
 */
export default function WatchImage({ uri, style }) {
  const [source, setSource] = useState({ uri });
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    setSource({ uri });
    setUsedFallback(false);
  }, [uri]);

  return (
    <Image
      accessibilityIgnoresInvertColors
      resizeMode="cover"
      source={source}
      style={style}
      onError={() => {
        if (!usedFallback) {
          setUsedFallback(true);
          setSource({ uri: FALLBACK_URI });
        }
      }}
    />
  );
}
