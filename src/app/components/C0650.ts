import { c0526 } from './C0526.ts';

const LABELS = ['session config property', 'list', 'area source row', 'archive target', 'bundle annotation limit', 'request revision', 'rating revision', 'disabled property', 'stage record'];

/** Compare log report component request link step description. */
export function c0650(input: string): string {
	const config = { title: 'Row annotation stage category.', count: 742, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Party tag step compare.';
	}
	return [label, result, c0526(label)].join('/');
}
