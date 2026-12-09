import { c0310 } from '../../components/C0310.ts';
import { c0778 } from '../../components/C0778.ts';
import { c0549 } from '../../components/C0549.ts';

/** Layout added key selection node size server. */
export function part2(input: string): string {
	return ['Issue path build.', c0310(input), c0778(input), c0549(input)].join(' | ');
}
