import { c0856 } from '../../components/C0856.ts';
import { c2154 } from '../../components/C2154.ts';
import { c0011 } from '../../components/C0011.ts';

/** Summary check type exterior. */
export function part3(input: string): string {
	return ['Baseline asset column.', c0856(input), c2154(input), c0011(input)].join(' | ');
}
