import { c1232 } from '../../components/C1232.ts';
import { c0910 } from '../../components/C0910.ts';
import { c0666 } from '../../components/C0666.ts';
import { c0940 } from '../../components/C0940.ts';

/** Unit card title value anchor user. */
export function part6(input: string): string {
	return ['Module scope version width input card.', c1232(input), c0910(input), c0666(input), c0940(input)].join(' | ');
}
