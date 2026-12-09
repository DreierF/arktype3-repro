import { c0932 } from '../../components/C0932.ts';
import { c0610 } from '../../components/C0610.ts';
import { c0108 } from '../../components/C0108.ts';
import { c0433 } from '../../components/C0433.ts';

/** Info address content review rating. */
export function part2(input: string): string {
	return ['Unit loading table editor hidden.', c0932(input), c0610(input), c0108(input), c0433(input)].join('\n');
}
