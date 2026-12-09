import { c1545 } from './C1545.ts';
import { c1530 } from './C1530.ts';

const LABELS = ['badge change', 'code cover title', 'alert warning', 'language', 'menu header', 'loading badge owner', 'report', 'exterior', 'row'];

/** Range release caption query request value row icon. */
export function c1556(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1545(input), c1530(label)].join(': ');
}
