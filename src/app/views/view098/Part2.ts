import { c1260 } from '../../components/C1260.ts';
import { c1660 } from '../../components/C1660.ts';
import { c1658 } from '../../components/C1658.ts';

/** Sort check field comment chart width style identifier rule. */
export function part2(input: string): string {
	return ['Code text selection toggle token.', c1260(input), c1660(input), c1658(input)].join(' ');
}
