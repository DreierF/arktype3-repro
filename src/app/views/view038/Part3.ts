import { c2535 } from '../../components/C2535.ts';
import { c0001 } from '../../components/C0001.ts';
import { c1602 } from '../../components/C1602.ts';

/** Severity location entry preview directory line. */
export function part3(input: string): string {
	return ['Added issue node.', c2535(input), c0001(input), c1602(input)].join(' | ');
}
