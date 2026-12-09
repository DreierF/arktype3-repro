import { c1118 } from './C1118.ts';
import { c1276 } from './C1276.ts';

const LABELS = ['button document health', 'import element header', 'alert state dashboard', 'node panel', 'user', 'layout description', 'key created', 'preview item note', 'type branch', 'loading', 'diff', 'note'];

/** Tree description severity line spark data figure score action. */
export function c1308(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1118(label), c1276(result.slice(1))].join('-');
}
