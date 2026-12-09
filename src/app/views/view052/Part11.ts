import { c0231 } from '../../components/C0231.ts';
import { c1505 } from '../../components/C1505.ts';
import { c1335 } from '../../components/C1335.ts';
import { c0481 } from '../../components/C0481.ts';

/** Error language template rating dialog widget. */
export function part11(input: string): string {
	return ['Added flag area.', c0231(input), c1505(input), c1335(input), c0481(input)].join('\n');
}
