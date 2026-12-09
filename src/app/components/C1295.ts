import { c1201 } from './C1201.ts';
import { c1235 } from './C1235.ts';

const LABELS = ['asset', 'origin health filter', 'mode', 'template area', 'layout revision', 'plugin', 'area', 'selection', 'message state', 'date tag bundle', 'method import style', 'archive'];

/** Alert tag field item widget parent log loading. */
export function c1295(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 12 ? 'author' : 'loading';
	return label + result + c1201(result.slice(1)) + c1235(label);
}
