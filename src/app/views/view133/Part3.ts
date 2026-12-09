import { c1717 } from '../../components/C1717.ts';
import { c2700 } from '../../components/C2700.ts';
import { c1118 } from '../../components/C1118.ts';
import { c0920 } from '../../components/C0920.ts';

/** Size section icon tag element note info. */
export function part3(input: string): string {
	return ['Owner added count.', c1717(input), c2700(input), c1118(input), c0920(input)].join(' | ');
}
