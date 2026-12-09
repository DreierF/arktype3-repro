import { c0104 } from '../../components/C0104.ts';
import { c0402 } from '../../components/C0402.ts';
import { c0140 } from '../../components/C0140.ts';
import { c2810 } from '../../components/C2810.ts';

/** Percent option count exterior comment. */
export function part4(input: string): string {
	return ['Origin check module branch range state token expand.', c0104(input), c0402(input), c0140(input), c2810(input)].join(' | ');
}
