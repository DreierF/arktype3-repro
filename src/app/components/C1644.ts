import { c1526 } from './C1526.ts';

const LABELS = ['link button origin', 'filter widget total', 'folder', 'update', 'dependency label chart', 'event branch health', 'progress'];

/** Added cover alert tooltip method origin. */
export function c1644(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1526(label)].join(' ');
}
