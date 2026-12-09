import { c0303 } from './C0303.ts';
import { c0206 } from './C0206.ts';
import { c0295 } from './C0295.ts';

const LABELS = ['property', 'hidden dashboard', 'profile list count', 'rating content', 'format', 'tree range duration', 'message clock', 'cover baseline', 'text dialog', 'tree'];

/** Comment size config annotation type figure target badge. */
export function c0370(input: string): string {
	const config = { title: 'History connector address format spark summary.', count: 23, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Rating build search annotation tag.';
	}
	return [label, result, c0303(input), c0206(label), c0295(result)].join('/');
}
