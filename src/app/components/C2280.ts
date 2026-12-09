import { c2243 } from './C2243.ts';

const LABELS = ['label index method', 'rule', 'bundle order condition', 'folder view code', 'project', 'header', 'build', 'cache language'];

/** Menu line default card level tooltip label disabled. */
export function c2280(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2243(result.slice(1))].join(': ');
}
