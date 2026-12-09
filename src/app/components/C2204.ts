import { c2160 } from './C2160.ts';
import { c2011 } from './C2011.ts';

const LABELS = ['view reason file', 'branch anchor test', 'preview alert compare', 'option unit', 'node', 'dashboard step report', 'field entry', 'dependency count'];

/** Input title summary item connector role setting. */
export function c2204(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2160(result.slice(1)), c2011(input)].join('-');
}
