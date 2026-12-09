import { c1809 } from '../../components/C1809.ts';
import { c1110 } from '../../components/C1110.ts';

/** Icon icon unit export node badge column. */
export function part1(input: string): string {
	return ['Trend query added period trend.', c1809(input), c1110(input)].join(' | ');
}
