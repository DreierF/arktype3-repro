import { c0799 } from './C0799.ts';
import { c0832 } from './C0832.ts';

const LABELS = ['import', 'editor type list', 'exterior address', 'role', 'dialog diff log', 'position source', 'tag language', 'file remark bundle', 'search range', 'search', 'query'];

/** Menu context limit bundle cover line chart badge setting. */
export function c0912(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0799(label), c0832(result)].join(': ');
}
