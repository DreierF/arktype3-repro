import { c0052 } from '../../components/C0052.ts';
import { c2791 } from '../../components/C2791.ts';
import { c2303 } from '../../components/C2303.ts';
import { c1150 } from '../../components/C1150.ts';

/** Layout action marker. */
export function part2(input: string): string {
	return ['Model history parent unit dependency list.', c0052(input), c2791(input), c2303(input), c1150(input)].join(' | ');
}
