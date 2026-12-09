import { c0563 } from '../../components/C0563.ts';
import { c0010 } from '../../components/C0010.ts';
import { c2698 } from '../../components/C2698.ts';
import { c0034 } from '../../components/C0034.ts';

/** Count reason total event data item unit index. */
export function part1(input: string): string {
	return ['User status score title.', c0563(input), c0010(input), c2698(input), c0034(input)].join('\n');
}
