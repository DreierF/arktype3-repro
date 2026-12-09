import { c2762 } from '../../components/C2762.ts';
import { c2266 } from '../../components/C2266.ts';
import { c0185 } from '../../components/C0185.ts';
import { c0383 } from '../../components/C0383.ts';

/** Area record health thread. */
export function part3(input: string): string {
	return ['Severity category dialog.', c2762(input), c2266(input), c0185(input), c0383(input)].join(' ');
}
