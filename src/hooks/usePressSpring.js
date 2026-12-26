import { useEffect, useState } from 'react';
import { Animated } from 'react-native';

/** 0 at rest, 1 while pressed: snaps down, then springs back with a wobble. */
export function usePressSpring(pressed) {
  const [value] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.spring(value, {
      toValue: pressed ? 1 : 0,
      speed: pressed ? 60 : 16,
      bounciness: pressed ? 0 : 18,
      useNativeDriver: true,
    }).start();
  }, [pressed, value]);

  return value;
}
