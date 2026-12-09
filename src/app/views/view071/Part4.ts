import { c0687 } from '../../components/C0687.ts';
import { c0269 } from '../../components/C0269.ts';
import { c2378 } from '../../components/C2378.ts';
import { c0318 } from '../../components/C0318.ts';

/** Text option collapse. */
export function part4(input: string): string {
	return ['Badge parent link.', c0687(input), c0269(input), c2378(input), c0318(input)].join(' ');
}
