import { c0723 } from '../../components/C0723.ts';
import { c2214 } from '../../components/C2214.ts';
import { c0409 } from '../../components/C0409.ts';

/** Detail remark request caption page. */
export function part1(input: string): string {
	return ['Query target caption review count dialog depth option.', c0723(input), c2214(input), c0409(input)].join(' ');
}
