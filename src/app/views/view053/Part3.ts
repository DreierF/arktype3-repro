import { c2718 } from '../../components/C2718.ts';
import { c1294 } from '../../components/C1294.ts';
import { c2209 } from '../../components/C2209.ts';
import { c2298 } from '../../components/C2298.ts';

/** Line token author entry. */
export function part3(input: string): string {
	return ['Marker unit config marker plugin expand config.', c2718(input), c1294(input), c2209(input), c2298(input)].join(' ');
}
