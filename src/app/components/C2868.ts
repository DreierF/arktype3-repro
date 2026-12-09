import { c2680 } from './C2680.ts';
import { c2754 } from './C2754.ts';

const LABELS = ['group depth info', 'loading tree search', 'scope', 'size error', 'tooltip', 'count record', 'limit list', 'button', 'clock'];

/** Account editor duration task note session text. */
export function c2868(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2680(result.slice(1)), c2754(input)].join(': ');
}
