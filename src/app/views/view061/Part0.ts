import { c0605 } from '../../components/C0605.ts';
import { c2001 } from '../../components/C2001.ts';
import { c1874 } from '../../components/C1874.ts';

/** Change selection option description album result. */
export function part0(input: string): string {
	return ['Role index added.', c0605(input), c2001(input), c1874(input)].join(' | ');
}
