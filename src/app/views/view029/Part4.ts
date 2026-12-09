import { c0736 } from '../../components/C0736.ts';
import { c2505 } from '../../components/C2505.ts';

/** Baseline total token table content template. */
export function part4(input: string): string {
	return ['Task cover user.', c0736(input), c2505(input)].join(' ');
}
