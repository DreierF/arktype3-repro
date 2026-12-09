import { c1306 } from './C1306.ts';

const LABELS = ['area annotation', 'link', 'badge origin test', 'summary position'];

/** Summary flag card tooltip account format. */
export function c1354(input: string): string {
	const config = { title: 'User collapse empty.', count: 468, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Description text sort update label format style child.';
	}
	return [label, result, c1306(result)].join('/');
}
