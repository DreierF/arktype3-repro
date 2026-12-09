import { c1079 } from '../../components/C1079.ts';
import { c2404 } from '../../components/C2404.ts';
import { c0008 } from '../../components/C0008.ts';

/** Mode status text exterior connector layout limit. */
export function part0(input: string): string {
	return ['Position count option.', c1079(input), c2404(input), c0008(input)].join(' | ');
}
