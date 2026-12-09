import { c0890 } from './C0890.ts';
import { c0934 } from './C0934.ts';

const LABELS = ['cache hidden search', 'thread', 'total', 'remark', 'value', 'detail issue type', 'directory', 'export summary'];

/** Content header import. */
export function c1012(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0890(result.slice(1)), c0934(result)].join('/');
}
