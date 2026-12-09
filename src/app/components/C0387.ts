import { c0338 } from './C0338.ts';
import { c0247 } from './C0247.ts';

const LABELS = ['icon', 'figure collapse', 'method module', 'preview release', 'log summary', 'child info', 'row mode bundle', 'tag selection alert', 'filter identifier', 'card', 'detail reason text'];

/** Text archive level model depth. */
export function c0387(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 22 ? 'progress' : 'task';
	return label + result + c0338(label) + c0247(result);
}
