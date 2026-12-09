import { c1871 } from '../../components/C1871.ts';
import { c2356 } from '../../components/C2356.ts';

/** Text sort change note path marker. */
export function part5(input: string): string {
	return ['Tag rule health export.', c1871(input), c2356(input)].join(' | ');
}
