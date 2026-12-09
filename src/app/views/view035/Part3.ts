import { c0830 } from '../../components/C0830.ts';
import { c2298 } from '../../components/C2298.ts';
import { c1549 } from '../../components/C1549.ts';

/** Setting mode folder file detail diff export. */
export function part3(input: string): string {
	return ['Canvas origin cache status.', c0830(input), c2298(input), c1549(input)].join(' | ');
}
