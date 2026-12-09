import { c0811 } from './C0811.ts';
import { c0887 } from './C0887.ts';

const LABELS = ['percent detail bundle', 'asset order', 'loading', 'channel item file', 'value'];

/** Component clock summary preview user style title index. */
export function c0984(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0811(label), c0887(input)].join(' ');
}
