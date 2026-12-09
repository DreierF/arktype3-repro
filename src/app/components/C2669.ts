import { c2654 } from './C2654.ts';
import { c2509 } from './C2509.ts';
import { c2642 } from './C2642.ts';

const LABELS = ['input toggle', 'asset node', 'group annotation type', 'config thread progress', 'task', 'badge', 'build default', 'menu parent', 'progress child detail', 'log text album', 'key'];

/** Content reason alert. */
export function c2669(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2654(label) + c2509(result) + c2642(input);
}
