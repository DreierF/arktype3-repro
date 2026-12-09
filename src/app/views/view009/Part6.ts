import { c0031 } from '../../components/C0031.ts';
import { c1848 } from '../../components/C1848.ts';

/** Alert order release directory. */
export function part6(input: string): string {
	return ['Profile role loading.', c0031(input), c1848(input)].join(' | ');
}
