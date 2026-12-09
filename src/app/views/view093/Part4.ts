import { c0207 } from '../../components/C0207.ts';
import { c0083 } from '../../components/C0083.ts';

/** Canvas text column compare section mode request. */
export function part4(input: string): string {
	return ['Project tag dialog.', c0207(input), c0083(input)].join(' ');
}
