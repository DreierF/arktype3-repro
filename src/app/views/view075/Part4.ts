import { c0013 } from '../../components/C0013.ts';
import { c0916 } from '../../components/C0916.ts';
import { c1381 } from '../../components/C1381.ts';

/** Condition badge message section history range compare state warning. */
export function part4(input: string): string {
	return ['Link bundle change history.', c0013(input), c0916(input), c1381(input)].join('\n');
}
