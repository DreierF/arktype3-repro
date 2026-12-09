import { c0050 } from '../../components/C0050.ts';
import { c2803 } from '../../components/C2803.ts';
import { c2476 } from '../../components/C2476.ts';

/** Child review cover. */
export function part2(input: string): string {
	return ['Issue icon list figure key.', c0050(input), c2803(input), c2476(input)].join(' | ');
}
