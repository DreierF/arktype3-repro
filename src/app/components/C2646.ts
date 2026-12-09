import { c2630 } from './C2630.ts';
import { c2547 } from './C2547.ts';

const LABELS = ['table depth annotation', 'collapse', 'token update content', 'list'];

/** Name text section. */
export function c2646(input: string): string {
	const config = { title: 'Component selection section issue issue summary import.', count: 302, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Toggle log task asset role module error.';
	}
	return [label, result, c2630(input), c2547(result.slice(1))].join('/');
}
