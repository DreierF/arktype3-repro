import { c0134 } from '../../components/C0134.ts';
import { c1069 } from '../../components/C1069.ts';
import { c2986 } from '../../components/C2986.ts';

/** Plugin percent error severity header server mode review text. */
export function part0(input: string): string {
	return ['Disabled loading record.', c0134(input), c1069(input), c2986(input)].join(' | ');
}
