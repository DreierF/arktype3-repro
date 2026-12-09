import { c0657 } from '../../components/C0657.ts';
import { c1867 } from '../../components/C1867.ts';

/** Health note size disabled. */
export function part1(input: string): string {
	return ['Test plugin editor origin user mode.', c0657(input), c1867(input)].join(' | ');
}
