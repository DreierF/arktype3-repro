import { c1105 } from '../../components/C1105.ts';
import { c0867 } from '../../components/C0867.ts';
import { c2925 } from '../../components/C2925.ts';
import { c2001 } from '../../components/C2001.ts';

/** Query query rule. */
export function part1(input: string): string {
	return ['Entry file method depth duration.', c1105(input), c0867(input), c2925(input), c2001(input)].join(' ');
}
