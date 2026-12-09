import { c2441 } from '../../components/C2441.ts';
import { c2151 } from '../../components/C2151.ts';

/** Location default limit menu. */
export function part11(input: string): string {
	return ['Folder category state.', c2441(input), c2151(input)].join(' | ');
}
