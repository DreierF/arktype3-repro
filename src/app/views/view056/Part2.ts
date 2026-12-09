import { c1154 } from '../../components/C1154.ts';
import { c0023 } from '../../components/C0023.ts';
import { c2897 } from '../../components/C2897.ts';
import { c2556 } from '../../components/C2556.ts';

/** Node entry card table. */
export function part2(input: string): string {
	return ['Selection action asset type channel.', c1154(input), c0023(input), c2897(input), c2556(input)].join(' ');
}
