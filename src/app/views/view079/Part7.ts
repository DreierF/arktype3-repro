import { c0340 } from '../../components/C0340.ts';
import { c0444 } from '../../components/C0444.ts';
import { c2904 } from '../../components/C2904.ts';

/** Model note title table. */
export function part7(input: string): string {
	return ['Created anchor component.', c0340(input), c0444(input), c2904(input)].join(' | ');
}
