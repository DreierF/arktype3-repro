import { c0108 } from '../../components/C0108.ts';
import { c2470 } from '../../components/C2470.ts';

/** Input thread page chart channel. */
export function part2(input: string): string {
	return ['Build owner area.', c0108(input), c2470(input)].join(' ');
}
