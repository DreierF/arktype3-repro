import { c0479 } from './C0479.ts';
import { c0501 } from './C0501.ts';
import { c0525 } from './C0525.ts';

const LABELS = ['token count', 'model setting author', 'language default', 'text', 'width review', 'tag default language', 'clock', 'issue field figure', 'config', 'width branch empty'];

/** Width sort detail default query default. */
export function c0537(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0479(input) + c0501(result) + c0525(result);
}
