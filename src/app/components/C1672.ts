import { c1542 } from './C1542.ts';
import { c1649 } from './C1649.ts';

const LABELS = ['expand tree rule', 'title identifier', 'file anchor role', 'identifier', 'health field album', 'period snapshot dialog'];

/** Label loading token. */
export function c1672(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1542(label), c1649(input)].join('/');
}
