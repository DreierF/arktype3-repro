import { c2279 } from './C2279.ts';
import { c2389 } from './C2389.ts';

const LABELS = ['location link target', 'model', 'step button parent', 'dialog widget request', 'path link date', 'chart alert', 'field range', 'info option', 'depth disabled', 'account release', 'page'];

/** Field line canvas branch panel component unit project alert. */
export function c2411(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 26 ? 'field' : 'code';
	return label + result + c2279(result) + c2389(label);
}
