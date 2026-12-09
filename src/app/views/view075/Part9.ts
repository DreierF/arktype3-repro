import { c1829 } from '../../components/C1829.ts';
import { c0468 } from '../../components/C0468.ts';

/** Description model tree type. */
export function part9(input: string): string {
	return ['Header type data branch cache.', c1829(input), c0468(input)].join('\n');
}
