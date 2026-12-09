import { c1300 } from '../../components/C1300.ts';
import { c1915 } from '../../components/C1915.ts';

/** Input name owner layout range state. */
export function part4(input: string): string {
	return ['Button parent option.', c1300(input), c1915(input)].join('\n');
}
