import { c0352 } from '../../components/C0352.ts';
import { c1843 } from '../../components/C1843.ts';

/** Hidden unit node label. */
export function part5(input: string): string {
	return ['Note address info.', c0352(input), c1843(input)].join(' | ');
}
