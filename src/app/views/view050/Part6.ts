import { c2608 } from '../../components/C2608.ts';
import { c1817 } from '../../components/C1817.ts';
import { c1228 } from '../../components/C1228.ts';
import { c0388 } from '../../components/C0388.ts';

/** Field message context. */
export function part6(input: string): string {
	return ['Album sort added field.', c2608(input), c1817(input), c1228(input), c0388(input)].join(' ');
}
