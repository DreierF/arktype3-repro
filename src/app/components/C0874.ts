import { c0813 } from './C0813.ts';
import { c0748 } from './C0748.ts';

const LABELS = ['language widget', 'size group report', 'content dialog', 'section component figure', 'empty task model', 'summary', 'percent mode', 'marker version', 'loading'];

/** Issue text context step state. */
export function c0874(input: string): string {
	const config = { title: 'Canvas target score table reason uptake context position.', count: 279, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Thread user source selection style release project pattern.';
	}
	return [label, result, c0813(label), c0748(input)].join('/');
}
