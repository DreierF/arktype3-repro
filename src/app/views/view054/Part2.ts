import { c1445 } from '../../components/C1445.ts';
import { c0167 } from '../../components/C0167.ts';

/** Module search health cover category filter. */
export function part2(input: string): string {
	return ['Location status line.', c1445(input), c0167(input)].join(' ');
}
