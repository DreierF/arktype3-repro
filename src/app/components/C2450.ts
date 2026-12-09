import { c2265 } from './C2265.ts';

const LABELS = ['change role category', 'condition test mode', 'limit connector event', 'comment width', 'target', 'tooltip', 'role snapshot reason', 'link status list', 'preview trend message'];

/** Setting rating option meter height location source. */
export function c2450(input: string): string {
	const config = { title: 'Origin action widget.', count: 194, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Widget record module sort note author.';
	}
	return [label, result, c2265(label)].join('-');
}
