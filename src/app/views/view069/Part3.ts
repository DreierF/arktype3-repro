import { c0691 } from '../../components/C0691.ts';
import { c1301 } from '../../components/C1301.ts';
import { c2258 } from '../../components/C2258.ts';

/** Caption category export role. */
export function part3(input: string): string {
	return ['Toggle content loading.', c0691(input), c1301(input), c2258(input)].join('\n');
}
