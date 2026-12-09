import { c0323 } from './C0323.ts';
import { c0216 } from './C0216.ts';

const LABELS = ['time event chart', 'reason', 'rule template', 'result', 'source', 'query warning', 'layout name', 'marker', 'field'];

/** Version clock language report tree request pattern comment. */
export function c0376(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0323(label), c0216(label)].join(': ');
}
