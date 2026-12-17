import { useEffect, useState } from 'react';
import type { AssetRef } from '../types/project';
import { resolveAssetUrl } from '../storage/db';

export function useAssetUrl(asset?: AssetRef): string | null {
  const [url, setUrl] = useState<string | null>(
    asset?.source === 'static' ? asset.url : null
  );

  useEffect(() => {
    let active = true;
    if (!asset) {
      setUrl(null);
      return;
    }
    if (asset.source === 'static') {
      setUrl(asset.url);
      return;
    }

    resolveAssetUrl(asset).then((resolved) => {
      if (active) setUrl(resolved);
    });

    return () => {
      active = false;
    };
  }, [asset]);

  return url;
}
