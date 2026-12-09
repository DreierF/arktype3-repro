import { c2303 } from '../../components/C2303.ts';
import { c0348 } from '../../components/C0348.ts';
import { c1331 } from '../../components/C1331.ts';

/** Area button input reason line album warning. */
export function part0(input: string): string {
	return ['Dependency default branch update.', c2303(input), c0348(input), c1331(input)].join(' ');
}
