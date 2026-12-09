import { c0343 } from '../../components/C0343.ts';
import { c1907 } from '../../components/C1907.ts';
import { c1576 } from '../../components/C1576.ts';
import { c0769 } from '../../components/C0769.ts';

/** Change column report level default event. */
export function part8(input: string): string {
	return ['Config warning diff canvas.', c0343(input), c1907(input), c1576(input), c0769(input)].join(' | ');
}
