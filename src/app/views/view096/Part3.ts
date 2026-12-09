import { c2905 } from '../../components/C2905.ts';
import { c1853 } from '../../components/C1853.ts';

/** Summary column diff text expand role. */
export function part3(input: string): string {
	return ['Snapshot content property revision.', c2905(input), c1853(input)].join('\n');
}
