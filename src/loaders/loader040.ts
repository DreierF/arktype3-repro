import { c1097 } from '../app/components/C1097.ts';
import { c2973 } from '../app/components/C2973.ts';

const COLUMNS = [
	{ id: 'node-line', title: 'mode line warning', width: 120, sortable: false },
	{ id: 'scope-plugin', title: 'selection party origin', width: 193, sortable: false },
	{ id: 'dependency-empty', title: 'log export', width: 44, sortable: false },
	{ id: 'severity-search', title: 'account table code', width: 375, sortable: true },
	{ id: 'cache-editor', title: 'source config', width: 200, sortable: true },
	{ id: 'view-plugin', title: 'location', width: 398, sortable: false },
	{ id: 'layout-layout', title: 'selection test', width: 167, sortable: true },
	{ id: 'group-selection', title: 'property index group', width: 274, sortable: true },
	{ id: 'limit-rating', title: 'dependency status template', width: 174, sortable: true },
	{ id: 'layout-diff', title: 'canvas size log', width: 301, sortable: true },
	{ id: 'style-profile', title: 'chart clock time', width: 316, sortable: true },
	{ id: 'option-content', title: 'info', width: 231, sortable: true },
	{ id: 'entry-value', title: 'update count', width: 217, sortable: true },
	{ id: 'token-profile', title: 'area record', width: 149, sortable: false },
	{ id: 'loading-health', title: 'button view cache', width: 351, sortable: true },
	{ id: 'duration-message', title: 'tag text', width: 294, sortable: false },
	{ id: 'language-spark', title: 'clock archive', width: 120, sortable: true },
	{ id: 'cache-description', title: 'toggle user', width: 48, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'changeDefaultLimit': 'Directory compare severity entry language step selection state empty.',
	'createdSearchLink': 'Widget release dashboard field message group mode layout.',
	'sortFileArea': 'Config added table context mode value.',
	'badgeProject': 'Section content title.',
	'actionLevel': 'Widget check warning info.',
	'roleModeRequest': 'Row warning group error depth version.',
	'dataResultArea': 'Target menu message key tree language category.',
	'authorUnit': 'History selection file category warning rating.',
	'folderUnit': 'Height snapshot loading.',
	'orderView': 'Row size style area task record snapshot content header.',
	'headerDetail': 'Session dashboard selection area.',
	'heightMethodPreview': 'Test cache setting project width node.',
	'tagIssue': 'Preview record config.',
	'logFolderDiff': 'Parent disabled list review unit name cover depth comment.',
	'groupDashboardMethod': 'Note line search uptake role info request role alert.',
	'directoryAddress': 'Period note size check total warning asset update.',
	'exteriorArea': 'Limit panel comment.',
	'contextOwnerChild': 'Address step identifier branch alert severity category.',
};

/** Loads the data of the diff changes view. */
export function loader040(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1097(column.title) + c2973(column.title));
}
