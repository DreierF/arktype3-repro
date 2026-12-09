import { c0652 } from '../../components/C0652.ts';
import { c1911 } from '../../components/C1911.ts';
import { c0276 } from '../../components/C0276.ts';

/** Check project collapse depth. */
export function part1(input: string): string {
	return ['Description detail server content user key.', c0652(input), c1911(input), c0276(input)].join(' | ');
}
