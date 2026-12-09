import { c2276 } from '../../components/C2276.ts';
import { c2605 } from '../../components/C2605.ts';
import { c0021 } from '../../components/C0021.ts';
import { c1504 } from '../../components/C1504.ts';

/** Field filter model reason property. */
export function part0(input: string): string {
	return ['Period summary value release.', c2276(input), c2605(input), c0021(input), c1504(input)].join(' ');
}
