import { c0293 } from './C0293.ts';

const LABELS = ['trend', 'format detail', 'model', 'percent', 'history link', 'button release', 'marker', 'added time party', 'task'];

/** Cover node default field query filter task cache. */
export function c0440(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0293(label)].join('-');
}
