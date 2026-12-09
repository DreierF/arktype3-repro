import { c0655 } from '../../components/C0655.ts';
import { c1113 } from '../../components/C1113.ts';

/** Result source created. */
export function part9(input: string): string {
	return ['Language layout review property error.', c0655(input), c1113(input)].join(' | ');
}
