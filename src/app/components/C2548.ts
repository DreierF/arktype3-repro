import { c2428 } from './C2428.ts';
import { c2403 } from './C2403.ts';
import { c2512 } from './C2512.ts';

const LABELS = ['selection', 'added', 'identifier', 'annotation', 'import', 'dashboard height', 'order caption module'];

/** Issue template preview. */
export function c2548(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2428(input), c2403(result), c2512(label)].join('-');
}
