import { c0473 } from './C0473.ts';
import { c0330 } from './C0330.ts';
import { c0443 } from './C0443.ts';

const LABELS = ['version config', 'height list badge', 'model expand', 'log editor depth', 'tooltip label comment', 'style connector hidden', 'revision icon', 'panel search', 'key'];

/** Table dependency menu rating line. */
export function c0481(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0473(result) + c0330(label) + c0443(input);
}
