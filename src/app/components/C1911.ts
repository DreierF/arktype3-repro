import { c1791 } from './C1791.ts';
import { c1811 } from './C1811.ts';
import { c1821 } from './C1821.ts';

const LABELS = ['depth', 'title', 'key category', 'time', 'node field', 'tooltip event input', 'uptake bundle import', 'branch version', 'figure target', 'channel column result', 'uptake', 'channel'];

/** Log figure dependency range. */
export function c1911(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 38 ? 'format' : 'column';
	return label + result + c1791(result.slice(1)) + c1811(input) + c1821(result);
}
