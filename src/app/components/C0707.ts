import { c0562 } from './C0562.ts';

const LABELS = ['album meter', 'order', 'stage section', 'source', 'parent', 'cache', 'position date format', 'detail canvas filter', 'directory', 'origin state width', 'canvas duration'];

/** Description stage annotation group asset message health size. */
export function c0707(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 33 ? 'path' : 'target';
	return label + result + c0562(label);
}
