import { c1026 } from './C1026.ts';

const LABELS = ['test section', 'date title', 'badge', 'method', 'dependency summary search', 'selection tooltip', 'version action trend', 'table depth account', 'selection info context'];

/** Dialog meter selection profile dashboard annotation element table. */
export function c1051(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'diff' : 'marker';
	return label + result + c1026(result.slice(1));
}
