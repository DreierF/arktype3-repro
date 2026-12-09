import { c0057 } from './C0057.ts';

const LABELS = ['style branch', 'state clock revision', 'description duration', 'request component party', 'warning file info', 'sort node progress', 'thread file', 'rating', 'dialog task property'];

/** Diff created cover progress collapse width export period canvas. */
export function c0248(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0057(input)].join(' ');
}
