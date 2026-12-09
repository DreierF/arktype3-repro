import { c1575 } from '../../components/C1575.ts';
import { c1208 } from '../../components/C1208.ts';
import { c0183 } from '../../components/C0183.ts';

/** List node step comment name build path branch. */
export function part2(input: string): string {
	return ['Reason module key.', c1575(input), c1208(input), c0183(input)].join(' ');
}
