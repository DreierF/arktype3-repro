import { c0045 } from '../../components/C0045.ts';
import { c2299 } from '../../components/C2299.ts';
import { c0080 } from '../../components/C0080.ts';

/** Record hidden count. */
export function part6(input: string): string {
	return ['Check project record panel input info.', c0045(input), c2299(input), c0080(input)].join(' ');
}
