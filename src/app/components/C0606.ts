import { c0433 } from './C0433.ts';
import { c0513 } from './C0513.ts';
import { c0578 } from './C0578.ts';

const LABELS = ['action total', 'channel tag', 'code', 'folder count', 'chart unit template', 'period rating', 'update rule option', 'label', 'level percent', 'dashboard reason', 'compare section loading', 'history'];

/** Field line sort. */
export function c0606(input: string): string {
	const config = { title: 'Marker flag profile diff step entry source page note.', count: 168, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Annotation template cache profile server default.';
	}
	return [label, result, c0433(label), c0513(result.slice(1)), c0578(result.slice(1))].join(' ');
}
