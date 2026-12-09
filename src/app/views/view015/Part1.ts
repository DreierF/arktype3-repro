import { c2121 } from '../../components/C2121.ts';
import { c0686 } from '../../components/C0686.ts';
import { c2479 } from '../../components/C2479.ts';
import { c2008 } from '../../components/C2008.ts';

/** Anchor position percent property score entry. */
export function part1(input: string): string {
	return ['Query state label.', c2121(input), c0686(input), c2479(input), c2008(input)].join(' | ');
}
