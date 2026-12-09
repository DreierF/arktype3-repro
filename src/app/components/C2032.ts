import { c1964 } from './C1964.ts';

const LABELS = ['period document score', 'collapse', 'caption report', 'toggle limit scope', 'column unit health', 'tag health user', 'period token', 'review annotation hidden', 'query record directory', 'project canvas model'];

/** Title note code role page toggle percent severity action. */
export function c2032(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1964(label)].join(': ');
}
