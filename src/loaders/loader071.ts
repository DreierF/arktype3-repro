import { c2508 } from '../app/components/C2508.ts';
import { c2402 } from '../app/components/C2402.ts';

const COLUMNS = [
	{ id: 'field-active', title: 'diff expand', width: 146, sortable: true },
	{ id: 'active-index', title: 'context diff', width: 164, sortable: true },
	{ id: 'element-area', title: 'layout', width: 125, sortable: true },
	{ id: 'toggle-selection', title: 'caption file', width: 68, sortable: true },
	{ id: 'config-account', title: 'button snapshot', width: 373, sortable: true },
	{ id: 'directory-annotation', title: 'tree rule history', width: 228, sortable: true },
	{ id: 'meter-task', title: 'anchor hidden context', width: 117, sortable: false },
	{ id: 'project-mode', title: 'log setting', width: 232, sortable: true },
	{ id: 'dashboard-disabled', title: 'range view branch', width: 75, sortable: false },
	{ id: 'card-limit', title: 'link format', width: 209, sortable: true },
	{ id: 'record-rating', title: 'module time', width: 246, sortable: false },
	{ id: 'list-meter', title: 'collapse size', width: 332, sortable: true },
	{ id: 'view-party', title: 'project condition', width: 98, sortable: false },
	{ id: 'compare-item', title: 'import user table', width: 151, sortable: false },
	{ id: 'snapshot-method', title: 'comment', width: 113, sortable: true },
	{ id: 'time-style', title: 'canvas step order', width: 101, sortable: false },
	{ id: 'account-parent', title: 'model child', width: 155, sortable: false },
	{ id: 'folder-album', title: 'target label', width: 334, sortable: true },
	{ id: 'line-model', title: 'area style', width: 382, sortable: true },
	{ id: 'update-marker', title: 'error title', width: 55, sortable: false },
	{ id: 'marker-description', title: 'dependency rule compare', width: 277, sortable: true },
	{ id: 'tooltip-style', title: 'data', width: 193, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'alertHidden': 'Dashboard import setting.',
	'tokenIdentifier': 'Name option active event author range depth.',
	'ratingTotal': 'Album file link date added.',
	'iconLayoutServer': 'Comment position mode editor preview index type chart page.',
	'contentIndexText': 'Header source identifier author archive.',
	'depthCollapse': 'Diff column alert.',
	'profileScoreEvent': 'Status snapshot component bundle.',
	'orderRatingHeight': 'Result health remark.',
	'modeArchiveTime': 'Test cache log context.',
	'propertyLevelIcon': 'Layout score record group dashboard event index.',
	'profilePercent': 'Level method bundle.',
	'nameErrorLimit': 'Cache document anchor figure message parent figure action.',
	'defaultEmpty': 'Type title rating profile count.',
	'branchPanel': 'Result property panel search archive.',
	'linkLink': 'Dashboard text created search detail export.',
	'rowStageDuration': 'Row added disabled thread source width.',
	'filterParentThread': 'Duration cover node alert.',
	'panelDependencyItem': 'Empty uptake filter page report name.',
	'coverLanguageModel': 'Error thread trend folder description role state origin annotation.',
	'countIndex': 'Time panel tag history baseline row node.',
	'flagEmpty': 'Spark editor document record source revision preview info method.',
	'healthDataHeader': 'Token size query duration depth comment area role.',
};

/** Loads the data of the workspace edit view. */
export function loader071(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2508(column.title) + c2402(column.title));
}
