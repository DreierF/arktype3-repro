import { c2007 } from '../../components/C2007.ts';
import { c2963 } from '../../components/C2963.ts';
import { c2907 } from '../../components/C2907.ts';

/** Range alert token. */
export function part0(input: string): string {
	return ['Item time created.', c2007(input), c2963(input), c2907(input)].join('\n');
}
