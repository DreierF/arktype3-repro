import { c2607 } from './C2607.ts';

const LABELS = ['clock duration', 'history detail', 'height compare', 'profile figure'];

/** Annotation revision server. */
export function c2656(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2607(result)].join(' ');
}
