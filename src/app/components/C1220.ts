import { c1097 } from './C1097.ts';
import { c1127 } from './C1127.ts';

const LABELS = ['note meter', 'list description style', 'height badge', 'column', 'setting'];

/** Check node mode button. */
export function c1220(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1097(label), c1127(result)].join('/');
}
