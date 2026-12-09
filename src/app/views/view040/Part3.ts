import { c0801 } from '../../components/C0801.ts';
import { c0147 } from '../../components/C0147.ts';
import { c2327 } from '../../components/C2327.ts';
import { c1459 } from '../../components/C1459.ts';

/** Asset type preview template target. */
export function part3(input: string): string {
	return ['Order line width added tag.', c0801(input), c0147(input), c2327(input), c1459(input)].join('\n');
}
