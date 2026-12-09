import { c2659 } from '../../components/C2659.ts';
import { c2673 } from '../../components/C2673.ts';

/** Progress source editor author status. */
export function part1(input: string): string {
	return ['Branch change revision area owner description group meter header.', c2659(input), c2673(input)].join(' | ');
}
