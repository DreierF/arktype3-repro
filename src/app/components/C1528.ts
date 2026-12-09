import { c1378 } from './C1378.ts';
import { c1502 } from './C1502.ts';
import { c1377 } from './C1377.ts';

const LABELS = ['input rating', 'date build input', 'compare width', 'widget', 'entry', 'child folder sort', 'album date', 'account origin user', 'loading event'];

/** Export export child. */
export function c1528(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1378(result), c1502(input), c1377(label)].join('-');
}
