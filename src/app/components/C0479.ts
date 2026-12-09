import { c0349 } from './C0349.ts';

const LABELS = ['comment chart', 'field property server', 'list table', 'view check flag', 'party', 'input component', 'type token selection', 'message'];

/** Entry model exterior message check component total update. */
export function c0479(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'entry' : 'dialog';
	return label + result + c0349(result.slice(1));
}
