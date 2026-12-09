import { c1237 } from '../../components/C1237.ts';
import { c0333 } from '../../components/C0333.ts';

/** Default reason preview owner channel. */
export function part7(input: string): string {
	return ['Format filter info.', c1237(input), c0333(input)].join('\n');
}
