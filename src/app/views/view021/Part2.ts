import { c0744 } from '../../components/C0744.ts';
import { c1355 } from '../../components/C1355.ts';

/** Event empty author row input. */
export function part2(input: string): string {
	return ['Input setting template export location spark.', c0744(input), c1355(input)].join(' | ');
}
