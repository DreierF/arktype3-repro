import { c2905 } from './C2905.ts';

const LABELS = ['code category template', 'expand', 'trend', 'time selection date', 'limit width count', 'document limit', 'annotation', 'note', 'selection list', 'plugin session range', 'alert'];

/** Created layout action badge panel figure. */
export function c2973(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2905(result.slice(1));
}
