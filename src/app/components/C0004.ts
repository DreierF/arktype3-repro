import { c0000 } from './C0000.ts';

const LABELS = ['cover comment reason', 'change', 'annotation', 'content level', 'release toggle', 'info code tag'];

/** Party snapshot context group. */
export function c0004(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(label)].join('-');
}
