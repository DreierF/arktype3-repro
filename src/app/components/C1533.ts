import { c1474 } from './C1474.ts';

const LABELS = ['connector', 'duration module unit', 'module dependency', 'label album', 'editor caption', 'style empty', 'dashboard group detail', 'plugin', 'profile origin', 'widget anchor collapse'];

/** Active dependency type album. */
export function c1533(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1474(input);
}
