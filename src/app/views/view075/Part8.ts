import { c0340 } from '../../components/C0340.ts';
import { c1148 } from '../../components/C1148.ts';
import { c2930 } from '../../components/C2930.ts';
import { c2615 } from '../../components/C2615.ts';

/** Column list parent account severity cache. */
export function part8(input: string): string {
	return ['Error setting location code description cover.', c0340(input), c1148(input), c2930(input), c2615(input)].join('\n');
}
