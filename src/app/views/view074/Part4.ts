import { c2111 } from '../../components/C2111.ts';
import { c1890 } from '../../components/C1890.ts';
import { c1094 } from '../../components/C1094.ts';

/** Method connector hidden owner property. */
export function part4(input: string): string {
	return ['Node anchor connector record path check.', c2111(input), c1890(input), c1094(input)].join('\n');
}
