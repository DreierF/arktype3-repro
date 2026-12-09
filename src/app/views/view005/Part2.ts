import { c0059 } from '../../components/C0059.ts';
import { c0218 } from '../../components/C0218.ts';

/** Header time header. */
export function part2(input: string): string {
	return ['Time diff description action sort anchor release.', c0059(input), c0218(input)].join(' | ');
}
