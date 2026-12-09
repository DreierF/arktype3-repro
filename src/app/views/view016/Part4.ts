import { c2021 } from '../../components/C2021.ts';
import { c0411 } from '../../components/C0411.ts';

/** Pattern file stage event expand model. */
export function part4(input: string): string {
	return ['Button cover parent.', c2021(input), c0411(input)].join(' | ');
}
