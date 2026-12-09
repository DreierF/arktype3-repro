import { c1821 } from './C1821.ts';
import { c1941 } from './C1941.ts';
import { c1827 } from './C1827.ts';

const LABELS = ['diff', 'height height template', 'item period query', 'type scope table', 'editor cover', 'tooltip', 'option layout position', 'action group table', 'action anchor', 'page channel detail', 'dialog', 'bundle'];

/** Test page expand. */
export function c1996(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1821(result.slice(1)), c1941(result.slice(1)), c1827(result)].join(': ');
}
