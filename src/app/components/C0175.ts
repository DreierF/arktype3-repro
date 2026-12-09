import { c0000 } from './C0000.ts';

const LABELS = ['branch button', 'format value element', 'active', 'session history property', 'note', 'row format', 'identifier asset', 'selection section', 'node', 'item layout', 'page'];

/** Severity export header percent archive button check. */
export function c0175(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 21 ? 'node' : 'created';
	return label + result + c0000(label);
}
