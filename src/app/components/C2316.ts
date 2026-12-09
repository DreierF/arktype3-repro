import { c2227 } from './C2227.ts';

const LABELS = ['severity module', 'archive data search', 'dialog created default', 'method section table', 'session parent', 'dependency group health', 'component', 'node folder range'];

/** Directory sort created loading action. */
export function c2316(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2227(result.slice(1))].join('-');
}
