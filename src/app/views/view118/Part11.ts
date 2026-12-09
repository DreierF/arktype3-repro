import { c1021 } from '../../components/C1021.ts';
import { c1185 } from '../../components/C1185.ts';
import { c2757 } from '../../components/C2757.ts';

/** Warning origin section. */
export function part11(input: string): string {
	return ['Group task review list server.', c1021(input), c1185(input), c2757(input)].join(' | ');
}
