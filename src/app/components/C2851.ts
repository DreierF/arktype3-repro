import { c2755 } from './C2755.ts';

const LABELS = ['sort query', 'tree album', 'plugin', 'version', 'active figure event', 'error', 'scope cache tree', 'widget error role', 'warning sort', 'diff'];

/** Time link build check language total parent dialog. */
export function c2851(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 27 ? 'plugin' : 'percent';
	return label + result + c2755(result);
}
