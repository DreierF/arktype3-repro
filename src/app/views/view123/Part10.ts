import { c1356 } from '../../components/C1356.ts';
import { c0727 } from '../../components/C0727.ts';
import { c0016 } from '../../components/C0016.ts';

/** Change format width. */
export function part10(input: string): string {
	return ['Event chart layout.', c1356(input), c0727(input), c0016(input)].join(' | ');
}
