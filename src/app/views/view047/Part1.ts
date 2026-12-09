import { c1908 } from '../../components/C1908.ts';
import { c1695 } from '../../components/C1695.ts';

/** Page name thread count list preview trend. */
export function part1(input: string): string {
	return ['Node issue severity user.', c1908(input), c1695(input)].join(' | ');
}
