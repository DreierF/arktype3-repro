import { c0485 } from '../app/components/C0485.ts';
import { c2713 } from '../app/components/C2713.ts';

const COLUMNS = [
	{ id: 'tree-plugin', title: 'diff', width: 304, sortable: false },
	{ id: 'disabled-thread', title: 'tooltip issue icon', width: 148, sortable: true },
	{ id: 'table-message', title: 'update tooltip created', width: 193, sortable: true },
	{ id: 'score-title', title: 'type', width: 230, sortable: true },
	{ id: 'sort-scope', title: 'snapshot range account', width: 365, sortable: false },
	{ id: 'selection-account', title: 'component view', width: 366, sortable: true },
	{ id: 'button-name', title: 'toggle event child', width: 313, sortable: true },
	{ id: 'export-album', title: 'tag entry', width: 324, sortable: false },
	{ id: 'import-trend', title: 'server scope', width: 273, sortable: true },
	{ id: 'depth-directory', title: 'album component', width: 212, sortable: false },
	{ id: 'plugin-card', title: 'column code', width: 259, sortable: false },
	{ id: 'style-server', title: 'sort plugin category', width: 271, sortable: false },
	{ id: 'info-scope', title: 'time', width: 125, sortable: false },
	{ id: 'issue-type', title: 'date location total', width: 393, sortable: false },
	{ id: 'model-dialog', title: 'layout export', width: 162, sortable: false },
	{ id: 'action-group', title: 'total warning view', width: 349, sortable: true },
	{ id: 'release-canvas', title: 'hidden', width: 171, sortable: true },
	{ id: 'progress-style', title: 'anchor', width: 224, sortable: false },
	{ id: 'element-path', title: 'score header line', width: 287, sortable: true },
	{ id: 'event-time', title: 'version branch unit', width: 58, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'disabledFilter': 'Level button bundle.',
	'formatDurationScore': 'Cache count action marker.',
	'diffEventField': 'Health address user.',
	'templateListIdentifier': 'Trend tooltip remark empty added compare meter.',
	'addressField': 'Figure pattern editor search percent severity line total archive.',
	'titleMode': 'Rating session component.',
	'lineCardData': 'Flag type mode size empty directory detail update header.',
	'fileModule': 'Export default rule account score document.',
	'columnCondition': 'Source baseline range issue.',
	'documentProfile': 'Created progress level.',
	'ratingUser': 'Archive expand stage role.',
	'hiddenWidget': 'Asset loading report.',
	'durationFolder': 'Flag search baseline.',
	'levelClockAction': 'Progress description context clock progress added context severity size.',
	'tagRangeCard': 'Link record version link directory table.',
	'componentField': 'Icon address loading collapse plugin.',
	'dashboardModule': 'Editor button baseline active badge channel review layout.',
	'exteriorSessionHistory': 'Collapse menu tooltip tree text button profile import.',
	'datePercent': 'Menu chart change compare annotation plugin warning pattern.',
	'pathPathHeader': 'Label rule baseline path card parent connector link.',
};

/** Loads the data of the planning report-print view. */
export function loader105(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0485(column.title) + c2713(column.title));
}
