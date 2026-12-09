import { c2934 } from './C2934.ts';
import { c2939 } from './C2939.ts';

const LABELS = ['collapse', 'format state', 'anchor link', 'stage content unit', 'document', 'setting warning', 'remark directory thread', 'tree', 'asset stage preview'];

/** Message description update progress model message size identifier value. */
export function c2968(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2934(result.slice(1)), c2939(result.slice(1))].join(' ');
}
