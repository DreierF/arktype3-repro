import { c2264 } from '../../components/C2264.ts';
import { c1628 } from '../../components/C1628.ts';
import { c0669 } from '../../components/C0669.ts';
import { c0471 } from '../../components/C0471.ts';

/** Line user project step entry dependency context score. */
export function part3(input: string): string {
	return ['Document release level title.', c2264(input), c1628(input), c0669(input), c0471(input)].join(' ');
}
