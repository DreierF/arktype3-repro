import { c1434 } from '../../components/C1434.ts';
import { c0820 } from '../../components/C0820.ts';
import { c1589 } from '../../components/C1589.ts';
import { c2272 } from '../../components/C2272.ts';

/** Condition identifier unit. */
export function part10(input: string): string {
	return ['Sort export node.', c1434(input), c0820(input), c1589(input), c2272(input)].join('\n');
}
