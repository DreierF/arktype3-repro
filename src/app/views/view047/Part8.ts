import { c0923 } from '../../components/C0923.ts';
import { c1049 } from '../../components/C1049.ts';
import { c1398 } from '../../components/C1398.ts';

/** Menu width percent message clock. */
export function part8(input: string): string {
	return ['Change layout warning canvas.', c0923(input), c1049(input), c1398(input)].join(' | ');
}
