import { c2632 } from '../../components/C2632.ts';
import { c1859 } from '../../components/C1859.ts';
import { c0602 } from '../../components/C0602.ts';

/** Format marker content. */
export function part3(input: string): string {
	return ['Export result name style detail property project.', c2632(input), c1859(input), c0602(input)].join(' | ');
}
