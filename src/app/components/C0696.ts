import { c0582 } from './C0582.ts';

const LABELS = ['category source property', 'thread layout', 'import clock', 'component model chart', 'created code identifier', 'action code', 'diff project'];

/** Thread author index. */
export function c0696(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0582(label)].join(' ');
}
