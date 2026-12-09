import { c1102 } from '../../components/C1102.ts';
import { c1970 } from '../../components/C1970.ts';

/** Empty stage level. */
export function part4(input: string): string {
	return ['Location total summary error.', c1102(input), c1970(input)].join('\n');
}
