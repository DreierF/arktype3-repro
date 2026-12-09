import { c0954 } from './C0954.ts';

const LABELS = ['height', 'selection', 'active dashboard tooltip', 'created', 'record'];

/** Text condition canvas connector key tree level count. */
export function c1080(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0954(label)].join('/');
}
