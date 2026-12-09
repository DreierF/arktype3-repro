import { c1221 } from './C1221.ts';

const LABELS = ['preview module', 'update pattern', 'task', 'item exterior', 'branch', 'title', 'value entry text'];

/** Source section path report. */
export function c1335(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'info' : 'anchor';
	return label + result + c1221(result);
}
