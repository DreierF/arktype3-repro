import { c2421 } from '../../components/C2421.ts';
import { c2138 } from '../../components/C2138.ts';

/** Disabled anchor token import group version key. */
export function part3(input: string): string {
	return ['Info height revision depth key version width tag method.', c2421(input), c2138(input)].join(' | ');
}
