import { c0577 } from './C0577.ts';

const LABELS = ['user', 'layout card layout', 'action', 'user', 'trend', 'party issue request', 'limit depth', 'action', 'context archive', 'text location language', 'request profile thread', 'percent'];

/** Spark figure format record. */
export function c0611(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'text' : 'alert';
	return label + result + c0577(input);
}
