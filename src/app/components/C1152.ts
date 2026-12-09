import { c1089 } from './C1089.ts';
import { c1055 } from './C1055.ts';

const LABELS = ['module', 'entry annotation dashboard', 'profile', 'widget account child', 'severity plugin', 'path revision document', 'option group', 'date limit', 'created', 'title canvas log', 'name style'];

/** Level test list table rating. */
export function c1152(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1089(label), c1055(label)].join('-');
}
