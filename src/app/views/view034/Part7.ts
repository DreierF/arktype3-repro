import { c1757 } from '../../components/C1757.ts';
import { c1190 } from '../../components/C1190.ts';
import { c2802 } from '../../components/C2802.ts';

/** Bundle result text size address marker alert warning. */
export function part7(input: string): string {
	return ['Link content card mode check result record.', c1757(input), c1190(input), c2802(input)].join(' | ');
}
