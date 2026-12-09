import { c0000 } from './C0000.ts';
import { c0006 } from './C0006.ts';

const LABELS = ['selection time', 'line remark record', 'trend user', 'size line', 'element author archive', 'severity config', 'revision', 'target', 'selection', 'revision', 'record chart'];

/** Cover tree marker marker identifier state index list dashboard. */
export function c0147(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'trend' : 'widget';
	return label + result + c0000(result.slice(1)) + c0006(input);
}
