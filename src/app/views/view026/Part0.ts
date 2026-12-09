import { c0811 } from '../../components/C0811.ts';
import { c0059 } from '../../components/C0059.ts';

/** Element filter component error label history. */
export function part0(input: string): string {
	return ['Revision editor percent.', c0811(input), c0059(input)].join('\n');
}
