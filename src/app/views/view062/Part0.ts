import { c2022 } from '../../components/C2022.ts';
import { c0472 } from '../../components/C0472.ts';
import { c0576 } from '../../components/C0576.ts';
import { c0623 } from '../../components/C0623.ts';

/** Alert history node style. */
export function part0(input: string): string {
	return ['Update document baseline.', c2022(input), c0472(input), c0576(input), c0623(input)].join(' ');
}
