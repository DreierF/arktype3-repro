import { c2737 } from './C2737.ts';
import { c2698 } from './C2698.ts';

const LABELS = ['owner', 'target filter channel', 'project active album', 'model snapshot document', 'origin session', 'message', 'compare'];

/** Default health collapse order meter added. */
export function c2752(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2737(input), c2698(result)].join(': ');
}
