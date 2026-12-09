import { c0946 } from '../../components/C0946.ts';
import { c0331 } from '../../components/C0331.ts';
import { c0849 } from '../../components/C0849.ts';

/** Tree code position item. */
export function part9(input: string): string {
	return ['Badge origin error label.', c0946(input), c0331(input), c0849(input)].join('\n');
}
