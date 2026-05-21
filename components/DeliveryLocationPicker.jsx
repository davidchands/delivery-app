'use client';

import { memo, useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { searchAddress, reverseGeocode } from '@/lib/geocoding';

const DeliveryMap = dynamic(() => import('@/components/DeliveryMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-surface-container-low text-sm text-on-surface-variant">
      Loading map...
    </div>
  ),
});

const KAHAMA_CENTER = [-3.8333, 32.6];

function DeliveryLocationPicker({ onLocationChange }) {
  const [position, setPosition] = useState(KAHAMA_CENTER);
  const [address, setAddress] = useState('');
  const [flyTo, setFlyTo] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);

  const searchRequestRef = useRef(0);
  const reverseRequestRef = useRef(0);
  const skipSearchRef = useRef(false);
  const onLocationChangeRef = useRef(onLocationChange);

  useEffect(() => {
    onLocationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  const notifyParent = useCallback((pos, addr) => {
    onLocationChangeRef.current?.({ position: pos, address: addr });
  }, []);

  const updateFromMap = useCallback(async (newPosition) => {
    setPosition(newPosition);

    const requestId = ++reverseRequestRef.current;
    setIsResolvingAddress(true);

    try {
      const resolved = await reverseGeocode(newPosition[0], newPosition[1]);
      if (requestId !== reverseRequestRef.current) return;

      skipSearchRef.current = true;
      setAddress(resolved);
      notifyParent(newPosition, resolved);
    } finally {
      if (requestId === reverseRequestRef.current) {
        setIsResolvingAddress(false);
      }
    }
  }, [notifyParent]);

  useEffect(() => {
    const trimmed = address.trim();
    if (skipSearchRef.current) {
      skipSearchRef.current = false;
      return;
    }
    if (trimmed.length < 6) return;

    const requestId = ++searchRequestRef.current;
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const result = await searchAddress(trimmed);
        if (requestId !== searchRequestRef.current || !result) return;

        setPosition(result.position);
        setFlyTo((n) => n + 1);
        skipSearchRef.current = true;
        setAddress(result.address);
        notifyParent(result.position, result.address);
      } finally {
        if (requestId === searchRequestRef.current) {
          setIsSearching(false);
        }
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [address, notifyParent]);

  return (
    <>
      <Card className="map-contained p-0 relative w-full h-[240px] rounded-xl overflow-hidden border-outline-variant shadow-sm">
        <DeliveryMap
          position={position}
          onPositionChange={updateFromMap}
          flyTo={flyTo}
        />
      </Card>
      <div>
        <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5 block">
          Describe your location (optional)
        </label>
        <textarea
          placeholder="Tap the map to drop a pin, or type an area or landmark..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full p-4 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:outline-none transition-all min-h-[100px] resize-none outline-none text-sm"
        />
        <p className="text-xs text-on-surface-variant mt-1.5 flex items-center gap-1.5">
          {(isSearching || isResolvingAddress) && (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          )}
          {isSearching
            ? 'Finding your location on the map...'
            : isResolvingAddress
              ? 'Updating address for selected pin...'
              : 'Tap or drag the pin on the map to choose your spot. Typing is optional.'}
        </p>
      </div>
    </>
  );
}

export default memo(DeliveryLocationPicker);
