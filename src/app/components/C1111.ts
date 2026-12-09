import { c1055 } from './C1055.ts';

const LABELS = ['owner key history', 'meter', 'text', 'event count default', 'dialog input position', 'tooltip total hidden', 'author parent identifier', 'log status task', 'time', 'input icon', 'card author', 'folder'];

/** Uptake percent style. */
export function c1111(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'dialog' : 'session';
	return label + result + c1055(result.slice(1));
}
