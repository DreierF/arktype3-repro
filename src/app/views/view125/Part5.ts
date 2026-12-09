import { c2043 } from '../../components/C2043.ts';
import { c1645 } from '../../components/C1645.ts';
import { c0780 } from '../../components/C0780.ts';
import { c1673 } from '../../components/C1673.ts';

/** Import caption note marker depth check. */
export function part5(input: string): string {
	return ['Target token position.', c2043(input), c1645(input), c0780(input), c1673(input)].join(' ');
}
