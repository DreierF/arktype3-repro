import { c1139 } from './C1139.ts';
import { c1247 } from './C1247.ts';
import { c1154 } from './C1154.ts';

const LABELS = ['change account view', 'event width update', 'tree description document', 'scope link import', 'profile scope file', 'layout canvas', 'added node', 'compare server depth', 'annotation identifier token'];

/** Default snapshot method condition step session party scope. */
export function c1289(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1139(input) + c1247(label) + c1154(input);
}
