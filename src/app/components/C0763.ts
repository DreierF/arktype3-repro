import { c0636 } from './C0636.ts';

const LABELS = ['clock language model', 'update mode spark', 'toggle stage source', 'selection', 'time model', 'key remark', 'added'];

/** Group link pattern compare compare asset filter card. */
export function c0763(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 27 ? 'info' : 'rule';
	return label + result + c0636(result.slice(1));
}
