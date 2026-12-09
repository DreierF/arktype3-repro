import { c0881 } from '../../components/C0881.ts';
import { c1432 } from '../../components/C1432.ts';
import { c2394 } from '../../components/C2394.ts';
import { c0063 } from '../../components/C0063.ts';

/** State limit task history column. */
export function part5(input: string): string {
	return ['Hidden uptake category empty.', c0881(input), c1432(input), c2394(input), c0063(input)].join(' | ');
}
