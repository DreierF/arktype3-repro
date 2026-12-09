import { c1817 } from './C1817.ts';

const LABELS = ['diff', 'directory figure flag', 'link', 'unit node meter', 'component column card', 'test', 'unit'];

/** Directory page config element reason. */
export function c2002(input: string): string {
	const config = { title: 'Annotation hidden rating area.', count: 791, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Count added condition.';
	}
	return [label, result, c1817(result)].join(' ');
}
