import { c1303 } from './C1303.ts';

const LABELS = ['cover', 'tooltip', 'canvas', 'default', 'canvas file added', 'log table', 'branch album'];

/** Sort model project snapshot total description summary description diff. */
export function c1359(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'panel' : 'name';
	return label + result + c1303(label);
}
