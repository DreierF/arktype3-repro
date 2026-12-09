import { c0463 } from '../../components/C0463.ts';
import { c2005 } from '../../components/C2005.ts';

/** Branch search user toggle. */
export function part3(input: string): string {
	return ['Asset update field.', c0463(input), c2005(input)].join('\n');
}
