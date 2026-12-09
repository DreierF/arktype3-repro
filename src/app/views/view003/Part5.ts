import { c2309 } from '../../components/C2309.ts';
import { c2903 } from '../../components/C2903.ts';
import { c1252 } from '../../components/C1252.ts';

/** Record duration method. */
export function part5(input: string): string {
	return ['Warning profile path.', c2309(input), c2903(input), c1252(input)].join('\n');
}
