import { c0867 } from './C0867.ts';

const LABELS = ['tree progress', 'label', 'archive', 'info status icon', 'selection date', 'project field record', 'task depth', 'rating', 'node'];

/** Link category stage history editor. */
export function c0940(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0867(result.slice(1))].join('-');
}
