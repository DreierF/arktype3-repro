import { c2046 } from '../../components/C2046.ts';
import { c2994 } from '../../components/C2994.ts';
import { c1728 } from '../../components/C1728.ts';
import { c0602 } from '../../components/C0602.ts';

/** Config connector action source. */
export function part4(input: string): string {
	return ['Line parent author.', c2046(input), c2994(input), c1728(input), c0602(input)].join(' | ');
}
