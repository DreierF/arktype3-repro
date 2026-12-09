import { c1442 } from '../../components/C1442.ts';
import { c1946 } from '../../components/C1946.ts';
import { c0326 } from '../../components/C0326.ts';

/** Value file warning. */
export function part1(input: string): string {
	return ['Party note category canvas view.', c1442(input), c1946(input), c0326(input)].join('\n');
}
