import { c2643 } from '../../components/C2643.ts';
import { c0068 } from '../../components/C0068.ts';

/** Spark annotation category row. */
export function part7(input: string): string {
	return ['Tree duration depth request reason collapse depth.', c2643(input), c0068(input)].join(' ');
}
