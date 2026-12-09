import { c1497 } from './C1497.ts';
import { c1452 } from './C1452.ts';

const LABELS = ['severity', 'pattern duration', 'plugin channel added', 'default language', 'dependency', 'percent', 'update party view', 'index cache identifier', 'sort', 'data', 'item', 'preview node'];

/** Severity element default stage source input exterior. */
export function c1583(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'spark' : 'hidden';
	return label + result + c1497(input) + c1452(label);
}
