import { c0657 } from '../../components/C0657.ts';
import { c0838 } from '../../components/C0838.ts';

/** Release type area language annotation section address. */
export function part1(input: string): string {
	return ['Action field option type.', c0657(input), c0838(input)].join(' ');
}
