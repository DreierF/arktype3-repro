import { c2900 } from '../../components/C2900.ts';
import { c1309 } from '../../components/C1309.ts';

/** Table size group loading entry directory. */
export function part6(input: string): string {
	return ['Group model state.', c2900(input), c1309(input)].join(' | ');
}
