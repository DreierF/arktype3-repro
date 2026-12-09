import { c0281 } from '../../components/C0281.ts';
import { c0214 } from '../../components/C0214.ts';
import { c1828 } from '../../components/C1828.ts';
import { c2517 } from '../../components/C2517.ts';

/** Issue search step record stage. */
export function part1(input: string): string {
	return ['Time tree icon target.', c0281(input), c0214(input), c1828(input), c2517(input)].join(' ');
}
