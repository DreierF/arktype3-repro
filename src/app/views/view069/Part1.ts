import { c2084 } from '../../components/C2084.ts';
import { c2380 } from '../../components/C2380.ts';

/** Update token badge. */
export function part1(input: string): string {
	return ['Field reason severity trend level.', c2084(input), c2380(input)].join(' ');
}
