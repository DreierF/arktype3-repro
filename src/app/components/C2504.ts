import { c2401 } from './C2401.ts';
import { c2392 } from './C2392.ts';

const LABELS = ['toggle', 'view', 'message', 'search annotation request', 'panel check', 'component revision'];

/** Server status channel category. */
export function c2504(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2401(label), c2392(label)].join(' ');
}
