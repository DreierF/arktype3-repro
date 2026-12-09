import { c1650 } from './C1650.ts';

const LABELS = ['annotation selection', 'archive source method', 'label account name', 'health tree node', 'width', 'role', 'key server code', 'input section', 'result mode', 'uptake'];

/** Dashboard tree editor style total. */
export function c1712(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1650(label)].join(': ');
}
