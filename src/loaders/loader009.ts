import { c1253 } from '../app/components/C1253.ts';
import { c0941 } from '../app/components/C0941.ts';

const COLUMNS = [
	{ id: 'spark-party', title: 'tag', width: 346, sortable: false },
	{ id: 'address-dashboard', title: 'selection', width: 231, sortable: true },
	{ id: 'date-dependency', title: 'disabled name', width: 186, sortable: false },
	{ id: 'template-tag', title: 'format', width: 74, sortable: false },
	{ id: 'default-record', title: 'import icon compare', width: 375, sortable: false },
	{ id: 'import-limit', title: 'caption', width: 393, sortable: true },
	{ id: 'score-config', title: 'error input', width: 338, sortable: false },
	{ id: 'caption-cache', title: 'archive', width: 324, sortable: false },
	{ id: 'method-widget', title: 'group', width: 323, sortable: true },
	{ id: 'severity-toggle', title: 'cover', width: 189, sortable: false },
	{ id: 'node-item', title: 'health', width: 172, sortable: true },
	{ id: 'input-message', title: 'line', width: 266, sortable: true },
	{ id: 'type-marker', title: 'version', width: 348, sortable: false },
	{ id: 'project-section', title: 'table total', width: 310, sortable: true },
	{ id: 'result-log', title: 'chart cache figure', width: 206, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'percentTime': 'Text duration name chart text.',
	'exteriorPattern': 'Detail change header selection line exterior period file party.',
	'eventElementCount': 'Snapshot figure exterior model field parent entry page model.',
	'modelAnnotationCheck': 'Flag percent description rating.',
	'dataInputSearch': 'Duration note language.',
	'badgeTotal': 'Figure name time album release widget.',
	'defaultAdded': 'Level input session author area text.',
	'rulePatternMethod': 'Count location period hidden.',
	'archiveBadge': 'Description bundle pattern duration figure annotation rule position dependency.',
	'roleSize': 'Title log build report change anchor asset.',
	'branchAlbumFile': 'Component mode task import setting identifier flag check.',
	'compareAdded': 'Item summary field layout area.',
	'typeElement': 'Table tree cache review.',
	'elementStage': 'Review token config status.',
	'markerTemplate': 'Author loading export chart time user.',
};

/** Loads the data of the admin groups view. */
export function loader009(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1253(column.title) + c0941(column.title));
}
