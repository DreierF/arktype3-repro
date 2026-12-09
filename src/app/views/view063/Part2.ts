import { c1809 } from '../../components/C1809.ts';
import { c1315 } from '../../components/C1315.ts';

/** Source baseline message config button. */
export function part2(input: string): string {
	return ['Meter button order collapse.', c1809(input), c1315(input)].join(' | ');
}
