import { c0646 } from '../../components/C0646.ts';
import { c1861 } from '../../components/C1861.ts';
import { c2007 } from '../../components/C2007.ts';

/** Item summary meter flag channel token. */
export function part3(input: string): string {
	return ['Category change total.', c0646(input), c1861(input), c2007(input)].join(' ');
}
