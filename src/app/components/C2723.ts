import { c2561 } from './C2561.ts';
import { c2594 } from './C2594.ts';
import { c2538 } from './C2538.ts';

const LABELS = ['channel panel', 'label', 'action content flag', 'method remark info', 'table'];

/** Report position tooltip card. */
export function c2723(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'filter' : 'review';
	return label + result + c2561(result) + c2594(result) + c2538(result);
}
