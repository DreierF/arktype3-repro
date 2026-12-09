import { c0293 } from './C0293.ts';
import { c0380 } from './C0380.ts';

const LABELS = ['token', 'review entry chart', 'request header', 'rating alert'];

/** Dashboard annotation server selection warning empty input. */
export function c0386(input: string): string {
	const config = { title: 'Exterior rule token mode level link.', count: 711, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Release rating depth size expand dependency filter section menu.';
	}
	return [label, result, c0293(result.slice(1)), c0380(result)].join(' ');
}
