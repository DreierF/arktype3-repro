import { c0802 } from '../../components/C0802.ts';
import { c2771 } from '../../components/C2771.ts';
import { c0202 } from '../../components/C0202.ts';

/** Group active area scope badge item setting. */
export function part3(input: string): string {
	return ['Cache path input.', c0802(input), c2771(input), c0202(input)].join('\n');
}
