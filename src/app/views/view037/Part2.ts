import { c2283 } from '../../components/C2283.ts';
import { c1773 } from '../../components/C1773.ts';
import { c2063 } from '../../components/C2063.ts';

/** Address tree progress. */
export function part2(input: string): string {
	return ['Canvas note category album date user code.', c2283(input), c1773(input), c2063(input)].join('\n');
}
