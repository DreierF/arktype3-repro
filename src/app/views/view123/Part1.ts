import { c2018 } from '../../components/C2018.ts';
import { c0628 } from '../../components/C0628.ts';
import { c2896 } from '../../components/C2896.ts';
import { c2673 } from '../../components/C2673.ts';

/** Profile filter report. */
export function part1(input: string): string {
	return ['Count language depth.', c2018(input), c0628(input), c2896(input), c2673(input)].join(' ');
}
