import { c0086 } from '../../components/C0086.ts';
import { c0566 } from '../../components/C0566.ts';
import { c1843 } from '../../components/C1843.ts';

/** Description info channel format. */
export function part1(input: string): string {
	return ['Category trend request archive description link content dialog.', c0086(input), c0566(input), c1843(input)].join(' | ');
}
