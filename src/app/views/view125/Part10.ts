import { c0673 } from '../../components/C0673.ts';
import { c1677 } from '../../components/C1677.ts';
import { c2762 } from '../../components/C2762.ts';

/** Element date flag source item path. */
export function part10(input: string): string {
	return ['Check name exterior.', c0673(input), c1677(input), c2762(input)].join(' | ');
}
