import { c2788 } from '../../components/C2788.ts';
import { c2063 } from '../../components/C2063.ts';

/** Check item album. */
export function part3(input: string): string {
	return ['Record loading owner change.', c2788(input), c2063(input)].join('\n');
}
