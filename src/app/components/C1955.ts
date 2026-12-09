import { c1944 } from './C1944.ts';
import { c1758 } from './C1758.ts';

const LABELS = ['file card', 'column address user', 'time view', 'alert range percent', 'header selection', 'loading', 'filter added', 'property height', 'change', 'diff', 'template detail'];

/** Message field meter. */
export function c1955(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'clock' : 'loading';
	return label + result + c1944(result.slice(1)) + c1758(label);
}
