import { c1203 } from '../../components/C1203.ts';
import { c0907 } from '../../components/C0907.ts';
import { c2632 } from '../../components/C2632.ts';

/** Option table size. */
export function part7(input: string): string {
	return ['Active caption position review token.', c1203(input), c0907(input), c2632(input)].join('\n');
}
