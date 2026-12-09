import { c2820 } from './C2820.ts';

const LABELS = ['section', 'result', 'chart summary label', 'condition width', 'build remark widget', 'percent request marker', 'link header', 'rule', 'document', 'line state button', 'import channel connector', 'order page location'];

/** Limit search issue page. */
export function c2940(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2820(label)].join('-');
}
