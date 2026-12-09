import { c0538 } from '../../components/C0538.ts';
import { c1123 } from '../../components/C1123.ts';

/** Column condition folder token rule. */
export function part2(input: string): string {
	return ['Warning icon score.', c0538(input), c1123(input)].join(' ');
}
