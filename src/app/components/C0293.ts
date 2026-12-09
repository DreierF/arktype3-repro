import { c0270 } from './C0270.ts';
import { c0156 } from './C0156.ts';
import { c0121 } from './C0121.ts';

const LABELS = ['cache file', 'identifier compare', 'column summary', 'meter author alert', 'list', 'tag profile reason', 'import level', 'report view origin', 'code level spark', 'index property'];

/** Filter message progress alert. */
export function c0293(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0270(label) + c0156(result) + c0121(result.slice(1));
}
