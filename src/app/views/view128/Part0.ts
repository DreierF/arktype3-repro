import { c0701 } from '../../components/C0701.ts';
import { c2160 } from '../../components/C2160.ts';

/** Language anchor data model section size. */
export function part0(input: string): string {
	return ['Result key document.', c0701(input), c2160(input)].join(' | ');
}
