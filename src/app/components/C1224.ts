import { c1215 } from './C1215.ts';

const LABELS = ['remark result', 'input user spark', 'created pattern', 'user message value', 'key origin', 'exterior album', 'link asset', 'panel task empty'];

/** Message status canvas export. */
export function c1224(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1215(label)].join(': ');
}
