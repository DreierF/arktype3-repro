import { c0893 } from '../../components/C0893.ts';
import { c0983 } from '../../components/C0983.ts';

/** Widget range tree unit. */
export function part9(input: string): string {
	return ['Created element collapse.', c0893(input), c0983(input)].join(' | ');
}
