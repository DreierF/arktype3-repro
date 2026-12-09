import { c2740 } from './C2740.ts';
import { c2794 } from './C2794.ts';
import { c2788 } from './C2788.ts';

const LABELS = ['link history time', 'diff depth connector', 'query hidden query', 'tooltip', 'rule cache', 'compare widget', 'status origin', 'view', 'comment'];

/** Spark preview row preview description data scope. */
export function c2828(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2740(result), c2794(input), c2788(result.slice(1))].join(' ');
}
