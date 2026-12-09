import { c1168 } from './C1168.ts';
import { c1199 } from './C1199.ts';

const LABELS = ['duration', 'config key', 'event', 'search', 'card history dependency', 'duration level', 'widget clock', 'issue badge branch', 'area', 'card date', 'selection period'];

/** Area user archive empty export dialog result review. */
export function c1316(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1168(input), c1199(input)].join(': ');
}
