import { c1086 } from '../../components/C1086.ts';
import { c1994 } from '../../components/C1994.ts';

/** Note cache toggle template. */
export function part1(input: string): string {
	return ['Archive method description level default size state.', c1086(input), c1994(input)].join(' | ');
}
