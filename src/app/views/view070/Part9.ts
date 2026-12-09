import { c2660 } from '../../components/C2660.ts';
import { c1211 } from '../../components/C1211.ts';
import { c0081 } from '../../components/C0081.ts';
import { c1221 } from '../../components/C1221.ts';

/** Summary value expand score step setting. */
export function part9(input: string): string {
	return ['Record directory code title review condition.', c2660(input), c1211(input), c0081(input), c1221(input)].join('\n');
}
