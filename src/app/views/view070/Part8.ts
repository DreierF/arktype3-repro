import { c0268 } from '../../components/C0268.ts';
import { c0458 } from '../../components/C0458.ts';

/** Menu directory spark compare config meter selection. */
export function part8(input: string): string {
	return ['Node default position reason.', c0268(input), c0458(input)].join(' ');
}
