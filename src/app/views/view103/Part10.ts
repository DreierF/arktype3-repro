import { c0393 } from '../../components/C0393.ts';
import { c1825 } from '../../components/C1825.ts';
import { c0370 } from '../../components/C0370.ts';

/** Group summary snapshot. */
export function part10(input: string): string {
	return ['Target item source message address.', c0393(input), c1825(input), c0370(input)].join(' ');
}
