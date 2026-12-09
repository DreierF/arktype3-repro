import { c0553 } from './C0553.ts';

const LABELS = ['step', 'preview', 'source progress', 'text key', 'depth condition', 'added', 'location dependency annotation', 'path detail', 'list'];

/** Asset pattern account. */
export function c0560(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0553(input)].join('-');
}
