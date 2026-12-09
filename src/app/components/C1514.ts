import { c1473 } from './C1473.ts';

const LABELS = ['marker time', 'data release', 'category folder asset', 'menu', 'table level health', 'build action selection', 'annotation link menu', 'branch'];

/** Key plugin check. */
export function c1514(input: string): string {
	const config = { title: 'Caption model anchor caption test header size.', count: 121, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'List panel toggle note element.';
	}
	return [label, result, c1473(result.slice(1))].join('/');
}
