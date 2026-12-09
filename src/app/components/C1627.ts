import { c1541 } from './C1541.ts';
import { c1583 } from './C1583.ts';

const LABELS = ['marker widget', 'layout', 'stage cache', 'view', 'warning total method', 'stage annotation', 'name query dashboard'];

/** Added baseline alert added server. */
export function c1627(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'sort' : 'date';
	return label + result + c1541(result) + c1583(result);
}
