import { c0737 } from './C0737.ts';

const LABELS = ['toggle warning', 'info dependency', 'section badge path', 'bundle', 'search', 'result', 'widget model name', 'change default', 'server search', 'snapshot health list', 'position progress'];

/** List count key dependency option line spark path. */
export function c0779(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 19 ? 'mode' : 'event';
	return label + result + c0737(result.slice(1));
}
