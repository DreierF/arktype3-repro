import { c2638 } from '../../components/C2638.ts';
import { c2990 } from '../../components/C2990.ts';

/** Section search widget warning archive baseline file. */
export function part7(input: string): string {
	return ['Baseline element query.', c2638(input), c2990(input)].join(' | ');
}
