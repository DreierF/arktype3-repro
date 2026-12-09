import { c1897 } from './C1897.ts';
import { c1877 } from './C1877.ts';
import { c1886 } from './C1886.ts';

const LABELS = ['note', 'issue source flag', 'category name', 'position summary', 'type card duration', 'level index', 'list warning', 'option', 'progress'];

/** Menu table annotation card asset model key. */
export function c2007(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 14 ? 'title' : 'field';
	return label + result + c1897(result) + c1877(result) + c1886(input);
}
