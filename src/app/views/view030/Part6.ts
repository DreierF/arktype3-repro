import { c0332 } from '../../components/C0332.ts';
import { c0655 } from '../../components/C0655.ts';

/** Toggle state range. */
export function part6(input: string): string {
	return ['Filter remark date.', c0332(input), c0655(input)].join('\n');
}
