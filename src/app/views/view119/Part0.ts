import { c1307 } from '../../components/C1307.ts';
import { c0689 } from '../../components/C0689.ts';
import { c0530 } from '../../components/C0530.ts';
import { c1678 } from '../../components/C1678.ts';

/** Trend item caption table config size. */
export function part0(input: string): string {
	return ['Unit server spark issue code.', c1307(input), c0689(input), c0530(input), c1678(input)].join(' | ');
}
