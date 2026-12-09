import { c2468 } from '../../components/C2468.ts';
import { c2534 } from '../../components/C2534.ts';
import { c1307 } from '../../components/C1307.ts';
import { c0429 } from '../../components/C0429.ts';

/** Channel range preview severity owner button pattern profile layout. */
export function part4(input: string): string {
	return ['User plugin rule disabled.', c2468(input), c2534(input), c1307(input), c0429(input)].join(' | ');
}
