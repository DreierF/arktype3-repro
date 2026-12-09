import { c0950 } from './C0950.ts';

const LABELS = ['code view preview', 'group type anchor', 'date cover', 'figure tooltip rating', 'report log chart', 'section badge action', 'card snapshot', 'empty created', 'date', 'compare toggle'];

/** Location order action component. */
export function c0966(input: string): string {
	const config = { title: 'Dialog node group.', count: 165, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Template archive method empty title log.';
	}
	return [label, result, c0950(input)].join('-');
}
