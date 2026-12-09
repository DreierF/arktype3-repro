import { c2623 } from '../../components/C2623.ts';
import { c0437 } from '../../components/C0437.ts';
import { c2087 } from '../../components/C2087.ts';

/** Description created config channel format config. */
export function part8(input: string): string {
	return ['Time branch active.', c2623(input), c0437(input), c2087(input)].join(' | ');
}
