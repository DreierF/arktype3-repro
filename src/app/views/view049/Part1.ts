import { c0508 } from '../../components/C0508.ts';
import { c2388 } from '../../components/C2388.ts';
import { c1703 } from '../../components/C1703.ts';

/** Server file record. */
export function part1(input: string): string {
	return ['Filter table note.', c0508(input), c2388(input), c1703(input)].join(' ');
}
