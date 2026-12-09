import { c0682 } from '../../components/C0682.ts';
import { c2418 } from '../../components/C2418.ts';
import { c2301 } from '../../components/C2301.ts';

/** Field anchor group detail group input. */
export function part7(input: string): string {
	return ['Compare card location.', c0682(input), c2418(input), c2301(input)].join(' ');
}
