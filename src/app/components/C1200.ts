import { c1119 } from './C1119.ts';

const LABELS = ['tooltip clock', 'section time entry', 'state server active', 'view module check', 'annotation log', 'record percent type', 'step', 'owner spark session', 'record', 'tag diff link'];

/** Limit warning icon rating field title request log. */
export function c1200(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1119(label)].join('-');
}
