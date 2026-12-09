import { c0264 } from './C0264.ts';

const LABELS = ['button', 'target', 'label', 'count tag', 'language collapse', 'marker query folder', 'target', 'clock', 'style'];

/** Diff condition info note pattern position reason. */
export function c0436(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0264(result)].join('/');
}
