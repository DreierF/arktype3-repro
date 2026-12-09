import { c1758 } from './C1758.ts';
import { c1933 } from './C1933.ts';

const LABELS = ['archive type import', 'project input scope', 'category', 'flag cover model', 'file percent', 'account', 'document view', 'position compare preview', 'loading entry', 'code section'];

/** Section export check level album entry module filter. */
export function c1936(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1758(label), c1933(result.slice(1))].join('-');
}
