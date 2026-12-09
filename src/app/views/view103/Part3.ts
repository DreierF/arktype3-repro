import { c1133 } from '../../components/C1133.ts';
import { c2001 } from '../../components/C2001.ts';
import { c1096 } from '../../components/C1096.ts';
import { c2210 } from '../../components/C2210.ts';

/** Compare total toggle. */
export function part3(input: string): string {
	return ['Unit test issue size path.', c1133(input), c2001(input), c1096(input), c2210(input)].join(' | ');
}
