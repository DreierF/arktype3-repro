import { c0902 } from './C0902.ts';
import { c0891 } from './C0891.ts';

const LABELS = ['node', 'condition type widget', 'plugin', 'template warning', 'export', 'mode percent history', 'snapshot clock'];

/** Party canvas build file history info label. */
export function c1003(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 48 ? 'path' : 'date';
	return label + result + c0902(label) + c0891(label);
}
