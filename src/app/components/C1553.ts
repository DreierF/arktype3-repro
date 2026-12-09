import { c1472 } from './C1472.ts';
import { c1440 } from './C1440.ts';
import { c1463 } from './C1463.ts';

const LABELS = ['group export change', 'title', 'method added unit', 'test file project', 'list setting', 'option', 'line import', 'owner log content', 'key warning uptake', 'content', 'level source request', 'limit default config'];

/** Hidden request rule build. */
export function c1553(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1472(label) + c1440(result.slice(1)) + c1463(label);
}
