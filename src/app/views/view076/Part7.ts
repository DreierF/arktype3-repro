import { c0760 } from '../../components/C0760.ts';
import { c0590 } from '../../components/C0590.ts';

/** Toggle section setting source. */
export function part7(input: string): string {
	return ['State title collapse added disabled flag.', c0760(input), c0590(input)].join(' | ');
}
