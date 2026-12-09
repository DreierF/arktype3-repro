import { c1126 } from '../app/components/C1126.ts';
import { c1254 } from '../app/components/C1254.ts';

const COLUMNS = [
	{ id: 'parent-toggle', title: 'parent', width: 229, sortable: false },
	{ id: 'meter-added', title: 'row rule cover', width: 320, sortable: true },
	{ id: 'toggle-action', title: 'child', width: 378, sortable: true },
	{ id: 'period-release', title: 'depth canvas description', width: 225, sortable: false },
	{ id: 'task-remark', title: 'meter table', width: 217, sortable: true },
	{ id: 'spark-author', title: 'model', width: 324, sortable: true },
	{ id: 'tree-severity', title: 'panel style chart', width: 48, sortable: true },
	{ id: 'review-spark', title: 'link', width: 158, sortable: false },
	{ id: 'language-unit', title: 'action test parent', width: 256, sortable: true },
	{ id: 'query-option', title: 'preview name revision', width: 305, sortable: false },
	{ id: 'warning-disabled', title: 'editor file', width: 161, sortable: true },
	{ id: 'log-result', title: 'tag key level', width: 388, sortable: true },
	{ id: 'marker-filter', title: 'clock unit action', width: 344, sortable: true },
	{ id: 'caption-request', title: 'section view period', width: 225, sortable: true },
	{ id: 'index-area', title: 'language', width: 97, sortable: false },
	{ id: 'hidden-cover', title: 'context depth baseline', width: 289, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'roleLocation': 'Data state loading chart loading test selection parent.',
	'componentMethod': 'Party revision task line revision result summary identifier widget.',
	'badgeDepthLayout': 'Thread document line server plugin project.',
	'alertQueryRecord': 'Remark type address context revision context error selection language.',
	'taskLimit': 'Server release column time source spark album date.',
	'errorWarning': 'Data method stage table folder field target session.',
	'badgeUpdate': 'Search default toggle section location.',
	'labelBadgeSnapshot': 'Style album meter task file percent user stage.',
	'logToken': 'Mode spark time severity user config disabled method tag.',
	'resultQueryDirectory': 'Task rating text task depth check session.',
	'snapshotBuild': 'Filter summary component origin change snapshot revision server author.',
	'sourceSelection': 'Button template widget identifier identifier property.',
	'totalUserLocation': 'Component group button icon build.',
	'createdTitleField': 'Loading column page author role reason.',
	'countPattern': 'Tree token path style.',
	'noteTag': 'Key compare key archive data identifier setting.',
};

/** Loads the data of the compare annotations view. */
export function loader030(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1126(column.title) + c1254(column.title));
}
