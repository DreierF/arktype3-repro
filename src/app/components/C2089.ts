import { c2079 } from './C2079.ts';

const LABELS = ['project', 'text dashboard', 'method album', 'file', 'duration'];

/** Archive snapshot entry header input menu active. */
export function c2089(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2079(result);
}
