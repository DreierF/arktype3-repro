import { c1083 } from '../../components/C1083.ts';
import { c2675 } from '../../components/C2675.ts';
import { c2650 } from '../../components/C2650.ts';

/** Panel disabled score source. */
export function part9(input: string): string {
	return ['Issue source menu.', c1083(input), c2675(input), c2650(input)].join('\n');
}
