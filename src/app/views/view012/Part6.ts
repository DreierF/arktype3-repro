import { c0261 } from '../../components/C0261.ts';
import { c2803 } from '../../components/C2803.ts';
import { c1377 } from '../../components/C1377.ts';
import { c2622 } from '../../components/C2622.ts';

/** Status alert disabled detail. */
export function part6(input: string): string {
	return ['Button cache health severity toggle.', c0261(input), c2803(input), c1377(input), c2622(input)].join(' | ');
}
