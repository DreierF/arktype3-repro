import { c1522 } from '../../components/C1522.ts';
import { c2693 } from '../../components/C2693.ts';

/** Project status query sort size. */
export function part0(input: string): string {
	return ['Sort issue label progress.', c1522(input), c2693(input)].join(' | ');
}
