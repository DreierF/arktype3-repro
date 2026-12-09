import { c1921 } from './C1921.ts';

const LABELS = ['query name', 'note', 'target code thread', 'archive channel role'];

/** Dashboard panel figure pattern value dialog option event. */
export function c2108(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1921(label)].join('/');
}
