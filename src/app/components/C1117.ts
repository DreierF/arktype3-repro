import { c1040 } from './C1040.ts';
import { c0972 } from './C0972.ts';
import { c1081 } from './C1081.ts';

const LABELS = ['path percent config', 'button stage caption', 'record disabled tooltip', 'diff model report', 'identifier connector', 'section', 'rating style module', 'parent', 'flag entry change', 'badge mode query', 'model module menu', 'directory'];

/** Height flag section section progress pattern disabled. */
export function c1117(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1040(result) + c0972(input) + c1081(input);
}
