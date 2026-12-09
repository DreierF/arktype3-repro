import { c2080 } from '../../components/C2080.ts';
import { c1518 } from '../../components/C1518.ts';
import { c0194 } from '../../components/C0194.ts';
import { c2300 } from '../../components/C2300.ts';

/** Export change step level column alert. */
export function part1(input: string): string {
	return ['Row branch group.', c2080(input), c1518(input), c0194(input), c2300(input)].join(' | ');
}
