import { c2715 } from '../../components/C2715.ts';
import { c2613 } from '../../components/C2613.ts';
import { c1754 } from '../../components/C1754.ts';

/** Property row description info. */
export function part2(input: string): string {
	return ['Spark history annotation meter active.', c2715(input), c2613(input), c1754(input)].join(' ');
}
