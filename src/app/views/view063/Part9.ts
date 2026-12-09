import { c1642 } from '../../components/C1642.ts';
import { c2154 } from '../../components/C2154.ts';

/** Parent summary pattern component category marker period. */
export function part9(input: string): string {
	return ['Parent property annotation.', c1642(input), c2154(input)].join(' | ');
}
