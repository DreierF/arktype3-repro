import { c1071 } from '../../components/C1071.ts';
import { c0615 } from '../../components/C0615.ts';
import { c2300 } from '../../components/C2300.ts';

/** Search result record asset. */
export function part4(input: string): string {
	return ['Tag dialog identifier scope format author.', c1071(input), c0615(input), c2300(input)].join(' | ');
}
