import { c1137 } from './C1137.ts';
import { c1047 } from './C1047.ts';

const LABELS = ['cover line name', 'height collapse', 'spark', 'hidden text', 'account marker tooltip', 'figure line selection', 'type button spark', 'preview dependency', 'dialog project', 'group'];

/** Reason header rule config author component reason badge. */
export function c1183(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'caption' : 'alert';
	return label + result + c1137(input) + c1047(result.slice(1));
}
