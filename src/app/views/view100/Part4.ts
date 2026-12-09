import { c2385 } from '../../components/C2385.ts';
import { c2704 } from '../../components/C2704.ts';
import { c1774 } from '../../components/C1774.ts';
import { c0771 } from '../../components/C0771.ts';

/** Error card duration branch. */
export function part4(input: string): string {
	return ['Component created rule.', c2385(input), c2704(input), c1774(input), c0771(input)].join(' | ');
}
