import { c0544 } from '../../components/C0544.ts';
import { c0299 } from '../../components/C0299.ts';

/** Collapse health stage item. */
export function part7(input: string): string {
	return ['Badge change dialog.', c0544(input), c0299(input)].join(' ');
}
