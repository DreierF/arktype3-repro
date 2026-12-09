import { c1250 } from './C1250.ts';
import { c1158 } from './C1158.ts';

const LABELS = ['code check', 'count history', 'collapse toggle', 'button album context', 'link request', 'row dependency rule', 'view', 'build', 'category user session', 'tree', 'data parent'];

/** Account node note time party note badge item selection. */
export function c1288(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1250(label), c1158(result.slice(1))].join('-');
}
