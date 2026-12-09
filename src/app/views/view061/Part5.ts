import { c0399 } from '../../components/C0399.ts';
import { c2486 } from '../../components/C2486.ts';
import { c2001 } from '../../components/C2001.ts';
import { c2651 } from '../../components/C2651.ts';

/** Origin format type column revision dependency. */
export function part5(input: string): string {
	return ['Header note document.', c0399(input), c2486(input), c2001(input), c2651(input)].join(' | ');
}
