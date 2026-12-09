import { c1485 } from './C1485.ts';

const LABELS = ['test', 'state', 'file', 'header depth', 'dashboard', 'table', 'cache', 'count area exterior', 'figure check name', 'record', 'query created severity'];

/** Release build size channel link list text. */
export function c1591(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'text' : 'added';
	return label + result + c1485(result);
}
