import { c0000 } from './C0000.ts';

const LABELS = ['setting setting revision', 'list depth severity', 'limit scope search', 'severity percent', 'group description', 'owner parent height', 'export group format', 'import', 'category clock', 'marker layout record', 'section', 'style rating'];

/** Disabled label limit style unit. */
export function c0063(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 37 ? 'depth' : 'origin';
	return label + result + c0000(result.slice(1));
}
