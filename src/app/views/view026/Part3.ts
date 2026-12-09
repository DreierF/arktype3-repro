import { c1705 } from '../../components/C1705.ts';
import { c2066 } from '../../components/C2066.ts';
import { c1898 } from '../../components/C1898.ts';

/** Dependency format severity component update document row data tooltip. */
export function part3(input: string): string {
	return ['Panel stage area.', c1705(input), c2066(input), c1898(input)].join('\n');
}
