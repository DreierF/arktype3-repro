import { c0050 } from '../../components/C0050.ts';
import { c1977 } from '../../components/C1977.ts';
import { c0278 } from '../../components/C0278.ts';

/** Total context level author context dialog. */
export function part2(input: string): string {
	return ['Review language baseline.', c0050(input), c1977(input), c0278(input)].join(' ');
}
