import { c2251 } from './C2251.ts';

const LABELS = ['button server limit', 'path sort version', 'spark empty caption', 'check', 'export key', 'category name module', 'period percent', 'history summary style', 'percent view figure', 'disabled area loading', 'time'];

/** Action tree entry style info token severity. */
export function c2359(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'style' : 'content';
	return label + result + c2251(label);
}
