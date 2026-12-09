import { c2141 } from '../../components/C2141.ts';
import { c2605 } from '../../components/C2605.ts';

/** Folder rule meter order flag. */
export function part2(input: string): string {
	return ['Role scope stage action review report.', c2141(input), c2605(input)].join(' | ');
}
