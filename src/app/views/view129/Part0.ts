import { c1117 } from '../../components/C1117.ts';
import { c2990 } from '../../components/C2990.ts';
import { c0008 } from '../../components/C0008.ts';
import { c1257 } from '../../components/C1257.ts';

/** Code channel cover. */
export function part0(input: string): string {
	return ['Group sort severity.', c1117(input), c2990(input), c0008(input), c1257(input)].join(' | ');
}
