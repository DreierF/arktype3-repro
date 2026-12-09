import { c0223 } from '../../components/C0223.ts';
import { c1383 } from '../../components/C1383.ts';
import { c1567 } from '../../components/C1567.ts';

/** Editor sort query loading summary filter. */
export function part4(input: string): string {
	return ['Property code size selection setting trend result.', c0223(input), c1383(input), c1567(input)].join('\n');
}
