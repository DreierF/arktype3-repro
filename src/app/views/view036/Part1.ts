import { c2005 } from '../../components/C2005.ts';
import { c1446 } from '../../components/C1446.ts';

/** Name version cover. */
export function part1(input: string): string {
	return ['Author value comment token style date warning header style.', c2005(input), c1446(input)].join('\n');
}
