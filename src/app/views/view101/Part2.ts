import { c1255 } from '../../components/C1255.ts';
import { c1280 } from '../../components/C1280.ts';
import { c0776 } from '../../components/C0776.ts';

/** Position type badge component layout text option unit compare. */
export function part2(input: string): string {
	return ['Position note active target size card section thread node.', c1255(input), c1280(input), c0776(input)].join(' ');
}
