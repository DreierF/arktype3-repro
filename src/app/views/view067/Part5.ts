import { c1451 } from '../../components/C1451.ts';
import { c2352 } from '../../components/C2352.ts';
import { c0238 } from '../../components/C0238.ts';
import { c2079 } from '../../components/C2079.ts';

/** Position export target. */
export function part5(input: string): string {
	return ['Field search element event column.', c1451(input), c2352(input), c0238(input), c2079(input)].join('\n');
}
