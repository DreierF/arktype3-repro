import { c2490 } from './C2490.ts';
import { c2474 } from './C2474.ts';
import { c2652 } from './C2652.ts';

const LABELS = ['pattern widget connector', 'server', 'selection type', 'range', 'icon album', 'text stage', 'filter property', 'tooltip'];

/** Toggle check profile review scope default text identifier. */
export function c2662(input: string): string {
	const config = { title: 'Option preview collapse disabled.', count: 76, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Percent width editor.';
	}
	return [label, result, c2490(result.slice(1)), c2474(input), c2652(result.slice(1))].join(' ');
}
