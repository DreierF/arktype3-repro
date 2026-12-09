import { c0006 } from './C0006.ts';

const LABELS = ['change setting', 'link directory', 'active', 'event level', 'toggle', 'target chart', 'dialog period', 'time baseline', 'result health toggle', 'line', 'disabled branch style'];

/** Directory layout loading dashboard review dialog view option. */
export function c0161(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0006(result);
}
