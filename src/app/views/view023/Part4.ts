import { c2126 } from '../../components/C2126.ts';
import { c0052 } from '../../components/C0052.ts';
import { c2794 } from '../../components/C2794.ts';
import { c2401 } from '../../components/C2401.ts';

/** Snapshot line setting index range dependency. */
export function part4(input: string): string {
	return ['Exterior disabled cover.', c2126(input), c0052(input), c2794(input), c2401(input)].join(' | ');
}
