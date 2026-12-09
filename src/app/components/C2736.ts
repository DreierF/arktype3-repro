import { c2643 } from './C2643.ts';

const LABELS = ['task search', 'option result condition', 'dashboard node', 'archive', 'item height session', 'template pattern parent', 'error key', 'chart limit range', 'diff comment'];

/** Layout percent name category thread sort link channel default. */
export function c2736(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2643(input)].join(' ');
}
