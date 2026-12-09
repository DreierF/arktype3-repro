import { c1980 } from '../../components/C1980.ts';
import { c1454 } from '../../components/C1454.ts';

/** Tooltip view created review query collapse. */
export function part0(input: string): string {
	return ['Annotation entry remark.', c1980(input), c1454(input)].join(' ');
}
