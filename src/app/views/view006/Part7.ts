import { c0840 } from '../../components/C0840.ts';
import { c0434 } from '../../components/C0434.ts';
import { c1002 } from '../../components/C1002.ts';

/** Period depth score review. */
export function part7(input: string): string {
	return ['Key percent collapse node added.', c0840(input), c0434(input), c1002(input)].join(' ');
}
