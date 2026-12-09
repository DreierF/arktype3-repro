import { c0811 } from '../../components/C0811.ts';
import { c0434 } from '../../components/C0434.ts';

/** Style hidden language test field. */
export function part7(input: string): string {
	return ['Status diff detail token status context.', c0811(input), c0434(input)].join(' ');
}
