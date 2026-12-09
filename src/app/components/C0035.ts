import { c0000 } from './C0000.ts';

const LABELS = ['percent', 'canvas archive token', 'dashboard area mode', 'limit session badge', 'index check type', 'query report percent', 'alert directory', 'date query result'];

/** Target option album config. */
export function c0035(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'sort' : 'scope';
	return label + result + c0000(label);
}
