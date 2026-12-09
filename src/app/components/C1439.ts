import { c1394 } from './C1394.ts';

const LABELS = ['disabled', 'percent', 'count', 'comment', 'disabled text description', 'branch layout selection', 'canvas language', 'card badge review'];

/** Column code trend review import description archive dialog owner. */
export function c1439(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'page' : 'tooltip';
	return label + result + c1394(input);
}
