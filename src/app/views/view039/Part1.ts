import { c1835 } from '../../components/C1835.ts';
import { c1639 } from '../../components/C1639.ts';
import { c0989 } from '../../components/C0989.ts';
import { c2518 } from '../../components/C2518.ts';

/** View menu row. */
export function part1(input: string): string {
	return ['Rating connector health report scope collapse rule.', c1835(input), c1639(input), c0989(input), c2518(input)].join(' | ');
}
