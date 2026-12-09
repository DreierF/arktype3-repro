import { c0490 } from '../../components/C0490.ts';
import { c2542 } from '../../components/C2542.ts';

/** Language owner entry. */
export function part2(input: string): string {
	return ['Alert pattern entry input summary history item.', c0490(input), c2542(input)].join(' ');
}
