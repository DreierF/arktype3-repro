import { c1601 } from '../../components/C1601.ts';
import { c1583 } from '../../components/C1583.ts';
import { c1038 } from '../../components/C1038.ts';
import { c2515 } from '../../components/C2515.ts';

/** Index compare status rating. */
export function part5(input: string): string {
	return ['Header exterior compare duration.', c1601(input), c1583(input), c1038(input), c2515(input)].join(' ');
}
