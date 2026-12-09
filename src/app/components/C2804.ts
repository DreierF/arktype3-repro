import { c2730 } from './C2730.ts';

const LABELS = ['file reason method', 'request', 'setting duration', 'alert owner', 'thread content', 'category', 'change', 'release'];

/** Token action link score loading. */
export function c2804(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2730(result)].join('/');
}
