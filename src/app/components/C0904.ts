import { c0761 } from './C0761.ts';

const LABELS = ['cover meter', 'header language test', 'info', 'range range identifier', 'filter badge version', 'limit info', 'caption bundle'];

/** Asset note diff location role error step severity. */
export function c0904(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0761(label)].join('/');
}
