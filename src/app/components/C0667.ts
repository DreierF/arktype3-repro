import { c0566 } from './C0566.ts';
import { c0539 } from './C0539.ts';

const LABELS = ['size content', 'dialog', 'property comment property', 'compare period', 'style toggle', 'tree chart cache', 'group meter config', 'element', 'area', 'preview tooltip', 'element field', 'config tag menu'];

/** Comment preview search selection export count description input account. */
export function c0667(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'history' : 'item';
	return label + result + c0566(label) + c0539(label);
}
