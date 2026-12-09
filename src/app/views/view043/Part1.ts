import { c2592 } from '../../components/C2592.ts';
import { c0333 } from '../../components/C0333.ts';
import { c1036 } from '../../components/C1036.ts';

/** Range view page flag category. */
export function part1(input: string): string {
	return ['Import icon user snapshot.', c2592(input), c0333(input), c1036(input)].join('\n');
}
