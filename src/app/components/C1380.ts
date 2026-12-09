import { c1371 } from './C1371.ts';
import { c1212 } from './C1212.ts';
import { c1308 } from './C1308.ts';

const LABELS = ['connector property button', 'language', 'badge widget server', 'reason bundle', 'list branch', 'percent summary', 'comment', 'annotation state scope'];

/** Unit active level token event action user code position. */
export function c1380(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1371(input), c1212(input), c1308(label)].join(' ');
}
