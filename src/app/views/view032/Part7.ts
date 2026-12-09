import { c1250 } from '../../components/C1250.ts';
import { c2836 } from '../../components/C2836.ts';
import { c1094 } from '../../components/C1094.ts';
import { c1247 } from '../../components/C1247.ts';

/** Caption header score message search category empty. */
export function part7(input: string): string {
	return ['Node default meter figure import item.', c1250(input), c2836(input), c1094(input), c1247(input)].join(' | ');
}
