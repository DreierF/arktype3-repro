import { c2486 } from '../../components/C2486.ts';
import { c0151 } from '../../components/C0151.ts';
import { c1666 } from '../../components/C1666.ts';

/** Note log input header empty. */
export function part1(input: string): string {
	return ['Area editor change user.', c2486(input), c0151(input), c1666(input)].join('\n');
}
