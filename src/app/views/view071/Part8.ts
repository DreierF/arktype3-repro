import { c0129 } from '../../components/C0129.ts';
import { c2695 } from '../../components/C2695.ts';

/** Percent time severity channel time limit format. */
export function part8(input: string): string {
	return ['Preview uptake unit.', c0129(input), c2695(input)].join('\n');
}
