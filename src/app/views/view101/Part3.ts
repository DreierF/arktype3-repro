import { c2242 } from '../../components/C2242.ts';
import { c2328 } from '../../components/C2328.ts';

/** Button module tag project format section. */
export function part3(input: string): string {
	return ['Task asset loading account.', c2242(input), c2328(input)].join('\n');
}
