import { c0190 } from './C0190.ts';
import { c0019 } from './C0019.ts';

const LABELS = ['mode document', 'collapse data card', 'diff model default', 'export section', 'dependency flag', 'baseline menu version', 'update', 'dialog language', 'profile level thread', 'state table field', 'card exterior', 'card element'];

/** Snapshot entry line position module description asset update. */
export function c0204(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0190(result.slice(1)), c0019(label)].join('-');
}
