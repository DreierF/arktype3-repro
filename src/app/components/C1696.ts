import { c1687 } from './C1687.ts';

const LABELS = ['created', 'config position test', 'model', 'query error plugin', 'action created panel', 'review', 'progress column session', 'width node', 'file condition album'];

/** Stage snapshot position compare. */
export function c1696(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1687(result.slice(1))].join('/');
}
