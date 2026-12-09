import { c1102 } from './C1102.ts';

const LABELS = ['address', 'state icon', 'plugin', 'chart', 'category node', 'bundle template card', 'party time field'];

/** Review limit project diff report. */
export function c1268(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1102(label)].join('/');
}
