import { c2678 } from '../../components/C2678.ts';
import { c0028 } from '../../components/C0028.ts';

/** Token identifier model. */
export function part9(input: string): string {
	return ['Profile percent target.', c2678(input), c0028(input)].join(' | ');
}
