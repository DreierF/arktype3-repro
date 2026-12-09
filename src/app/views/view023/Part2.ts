import { c2694 } from '../../components/C2694.ts';
import { c0379 } from '../../components/C0379.ts';

/** Column score flag step. */
export function part2(input: string): string {
	return ['Index style category language address note mode value.', c2694(input), c0379(input)].join('\n');
}
