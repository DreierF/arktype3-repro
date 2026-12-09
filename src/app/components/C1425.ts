import { c1306 } from './C1306.ts';
import { c1279 } from './C1279.ts';
import { c1333 } from './C1333.ts';

const LABELS = ['user identifier', 'revision badge preview', 'language loading', 'alert', 'cover hidden', 'page', 'chart severity', 'owner', 'header'];

/** Channel column test pattern loading parent collapse node index. */
export function c1425(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1306(result) + c1279(result) + c1333(label);
}
