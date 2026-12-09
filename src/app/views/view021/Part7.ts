import { c1403 } from '../../components/C1403.ts';
import { c1278 } from '../../components/C1278.ts';
import { c2809 } from '../../components/C2809.ts';

/** Progress severity folder. */
export function part7(input: string): string {
	return ['Loading editor level.', c1403(input), c1278(input), c2809(input)].join(' ');
}
