import { c0722 } from './C0722.ts';

const LABELS = ['method', 'task history', 'template tooltip', 'compare annotation', 'category empty', 'tree', 'height column', 'method', 'range model history', 'template status history'];

/** Author filter session config code test group connector. */
export function c0815(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 36 ? 'connector' : 'profile';
	return label + result + c0722(label);
}
