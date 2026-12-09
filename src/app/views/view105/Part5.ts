import { c1594 } from '../../components/C1594.ts';
import { c2902 } from '../../components/C2902.ts';
import { c1191 } from '../../components/C1191.ts';

/** Selection order source toggle. */
export function part5(input: string): string {
	return ['Uptake width entry.', c1594(input), c2902(input), c1191(input)].join(' ');
}
