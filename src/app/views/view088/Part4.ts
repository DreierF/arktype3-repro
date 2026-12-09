import { c2976 } from '../../components/C2976.ts';
import { c0944 } from '../../components/C0944.ts';
import { c1714 } from '../../components/C1714.ts';

/** Property link flag component folder. */
export function part4(input: string): string {
	return ['Asset export file.', c2976(input), c0944(input), c1714(input)].join(' | ');
}
