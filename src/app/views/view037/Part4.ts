import { c1547 } from '../../components/C1547.ts';
import { c1729 } from '../../components/C1729.ts';
import { c2123 } from '../../components/C2123.ts';

/** Section header spark. */
export function part4(input: string): string {
	return ['Trend count style version table.', c1547(input), c1729(input), c2123(input)].join(' | ');
}
