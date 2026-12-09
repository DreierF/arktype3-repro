import { c1146 } from '../../components/C1146.ts';
import { c0077 } from '../../components/C0077.ts';
import { c1816 } from '../../components/C1816.ts';
import { c0084 } from '../../components/C0084.ts';

/** Task path card template baseline model. */
export function part6(input: string): string {
	return ['Editor preview anchor.', c1146(input), c0077(input), c1816(input), c0084(input)].join(' ');
}
