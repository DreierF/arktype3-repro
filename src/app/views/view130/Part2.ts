import { c0897 } from '../../components/C0897.ts';
import { c1606 } from '../../components/C1606.ts';
import { c2061 } from '../../components/C2061.ts';

/** Row condition target. */
export function part2(input: string): string {
	return ['Figure list widget baseline summary project method canvas.', c0897(input), c1606(input), c2061(input)].join('\n');
}
