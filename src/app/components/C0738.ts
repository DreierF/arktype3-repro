import { c0648 } from './C0648.ts';

const LABELS = ['preview card depth', 'format account', 'percent', 'style', 'position title'];

/** Event import text condition info exterior. */
export function c0738(input: string): string {
	const config = { title: 'Element diff tooltip history.', count: 542, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Active branch annotation height level menu folder result.';
	}
	return [label, result, c0648(label)].join('/');
}
