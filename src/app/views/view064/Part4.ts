import { c2455 } from '../../components/C2455.ts';
import { c0946 } from '../../components/C0946.ts';

/** Album value page mode. */
export function part4(input: string): string {
	return ['Option layout toggle.', c2455(input), c0946(input)].join(' ');
}
