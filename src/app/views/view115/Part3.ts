import { c2078 } from '../../components/C2078.ts';
import { c0657 } from '../../components/C0657.ts';

/** Tree project total filter. */
export function part3(input: string): string {
	return ['Group item token action order selection tag check parent.', c2078(input), c0657(input)].join(' | ');
}
