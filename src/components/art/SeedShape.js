import { G, Path } from 'react-native-svg';

import { COLORS } from '../../constants';

/**
 * A golden-brown seed, tilted, just starting to sprout. For use inside an
 * Svg; centered on (0, 0) and about 18 wide by 25 tall.
 */
export function SeedShape() {
  return (
    <G transform="rotate(24)">
      {/* sprout */}
      <Path d="M 0 -6 Q 0.5 -9 -1 -11" stroke={COLORS.leafLight} strokeWidth={1.8} strokeLinecap="round" fill="none" />
      <Path d="M -1 -10.5 C -1 -14 -5 -15.5 -8 -13.5 C -7 -10 -4 -8.5 -1 -10.5 Z" fill={COLORS.leafLight} />
      {/* shell: pointed at the top, plump at the bottom */}
      <Path
        d="M 0 -8 C 2.5 -4.5 6.6 -0.5 6.6 5 C 6.6 9.8 3.6 12 0 12 C -3.6 12 -6.6 9.8 -6.6 5 C -6.6 -0.5 -2.5 -4.5 0 -8 Z"
        fill={COLORS.seed}
        stroke={COLORS.seedDark}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* lit side, seam and shine */}
      <Path d="M -0.6 -5.5 C -2.6 -2.5 -5.4 0.5 -5.4 5 C -5.4 8 -4 10 -2 10.7 C -3.2 5 -2.4 0 -0.6 -5.5 Z" fill={COLORS.glow} />
      <Path d="M 0.8 -3.5 Q 3.4 3 1.6 9.5" stroke={COLORS.seedDark} strokeWidth={1.1} strokeLinecap="round" opacity={0.65} fill="none" />
      <Path d="M -3.9 2.2 L -4 5.4" stroke={COLORS.paper} strokeWidth={1.5} strokeLinecap="round" />
    </G>
  );
}
