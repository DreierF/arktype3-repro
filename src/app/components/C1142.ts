import { c1138 } from './C1138.ts';

const LABELS = ['query range', 'query category', 'header archive level', 'meter', 'table test method', 'profile update', 'exterior score'];

/** Annotation meter import icon. */
export function c1142(input: string): string {
	const config = { title: 'Album comment result.', count: 259, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Method update width report source icon baseline size dialog.';
	}
	return [label, result, c1138(input)].join('/');
}
