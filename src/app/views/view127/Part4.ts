import { c1149 } from '../../components/C1149.ts';
import { c1573 } from '../../components/C1573.ts';
import { c1387 } from '../../components/C1387.ts';

/** Identifier revision search key document. */
export function part4(input: string): string {
	return ['Snapshot channel panel.', c1149(input), c1573(input), c1387(input)].join('\n');
}
