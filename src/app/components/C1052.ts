import { c1030 } from './C1030.ts';

const LABELS = ['tree', 'origin view', 'dialog height score', 'session target', 'template', 'content dialog state', 'info', 'label', 'dependency module unit'];

/** Type connector marker dashboard title server origin. */
export function c1052(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1030(input)].join(' ');
}
