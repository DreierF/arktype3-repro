import { c0199 } from '../../components/C0199.ts';
import { c1304 } from '../../components/C1304.ts';

/** Progress node folder meter filter exterior field compare. */
export function part4(input: string): string {
	return ['Request address count.', c0199(input), c1304(input)].join(' | ');
}
