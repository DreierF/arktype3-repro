import { c2600 } from '../../components/C2600.ts';
import { c0424 } from '../../components/C0424.ts';
import { c0790 } from '../../components/C0790.ts';

/** Progress thread detail check. */
export function part0(input: string): string {
	return ['Export thread card diff.', c2600(input), c0424(input), c0790(input)].join(' | ');
}
