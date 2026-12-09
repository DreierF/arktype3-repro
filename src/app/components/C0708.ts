import { c0544 } from './C0544.ts';
import { c0562 } from './C0562.ts';
import { c0512 } from './C0512.ts';

const LABELS = ['pattern config link', 'alert', 'disabled figure branch', 'spark', 'user format token', 'badge', 'node thread', 'project', 'active row', 'model description', 'export'];

/** Record dialog config trend query badge range. */
export function c0708(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0544(result), c0562(result.slice(1)), c0512(label)].join('-');
}
