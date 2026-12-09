import { c2421 } from '../../components/C2421.ts';
import { c0306 } from '../../components/C0306.ts';

/** Selection header annotation action menu item. */
export function part1(input: string): string {
	return ['Query search identifier spark.', c2421(input), c0306(input)].join('\n');
}
