import { c1502 } from '../../components/C1502.ts';
import { c1072 } from '../../components/C1072.ts';

/** Target height stage option record document layout. */
export function part6(input: string): string {
	return ['Toggle event table.', c1502(input), c1072(input)].join('\n');
}
