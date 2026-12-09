import { c0808 } from './C0808.ts';
import { c0720 } from './C0720.ts';
import { c0873 } from './C0873.ts';

const LABELS = ['tag', 'input rule input', 'role', 'tree loading', 'dialog template expand', 'widget meter order', 'reason user'];

/** Rule step document source chart component. */
export function c0883(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 37 ? 'default' : 'row';
	return label + result + c0808(result) + c0720(result) + c0873(result);
}
