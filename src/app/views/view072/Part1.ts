import { c2465 } from '../../components/C2465.ts';
import { c1075 } from '../../components/C1075.ts';
import { c0917 } from '../../components/C0917.ts';
import { c2405 } from '../../components/C2405.ts';

/** User report active profile. */
export function part1(input: string): string {
	return ['Header location scope.', c2465(input), c1075(input), c0917(input), c2405(input)].join(' | ');
}
