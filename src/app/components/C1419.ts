import { c1261 } from './C1261.ts';

const LABELS = ['plugin', 'meter connector pattern', 'document', 'note', 'dialog reason input', 'stage compare', 'meter query', 'log snapshot section'];

/** Export icon query mode unit preview diff. */
export function c1419(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 46 ? 'alert' : 'anchor';
	return label + result + c1261(result);
}
