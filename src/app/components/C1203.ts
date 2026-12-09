import { c1079 } from './C1079.ts';
import { c1095 } from './C1095.ts';

const LABELS = ['time score', 'card language identifier', 'rating', 'index', 'limit status origin', 'revision disabled', 'party model note', 'title'];

/** Marker template canvas loading title import child health. */
export function c1203(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'sort' : 'condition';
	return label + result + c1079(result.slice(1)) + c1095(input);
}
