import { c1221 } from './C1221.ts';

const LABELS = ['directory', 'bundle', 'list', 'child', 'link role', 'config property active'];

/** Connector height type badge condition sort uptake compare. */
export function c1248(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1221(label)].join('/');
}
