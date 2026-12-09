import { c0918 } from '../../components/C0918.ts';
import { c2270 } from '../../components/C2270.ts';
import { c2056 } from '../../components/C2056.ts';
import { c0386 } from '../../components/C0386.ts';

/** Range directory order. */
export function part1(input: string): string {
	return ['Header baseline filter alert text score header loading width.', c0918(input), c2270(input), c2056(input), c0386(input)].join('\n');
}
