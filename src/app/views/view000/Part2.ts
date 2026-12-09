import { c1100 } from '../../components/C1100.ts';
import { c2906 } from '../../components/C2906.ts';

/** Table compare query sort label report pattern. */
export function part2(input: string): string {
	return ['Button target entry sort.', c1100(input), c2906(input)].join(' ');
}
