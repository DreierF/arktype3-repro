import { c0061 } from '../app/components/C0061.ts';
import { c0645 } from '../app/components/C0645.ts';

const COLUMNS = [
	{ id: 'list-annotation', title: 'sort description link', width: 137, sortable: true },
	{ id: 'default-mode', title: 'message', width: 180, sortable: true },
	{ id: 'flag-table', title: 'model', width: 352, sortable: false },
	{ id: 'role-owner', title: 'exterior update empty', width: 259, sortable: false },
	{ id: 'mode-tree', title: 'asset component button', width: 289, sortable: true },
	{ id: 'check-connector', title: 'entry', width: 329, sortable: false },
	{ id: 'list-rating', title: 'review query stage', width: 265, sortable: false },
	{ id: 'cover-value', title: 'button info', width: 247, sortable: false },
	{ id: 'index-warning', title: 'description', width: 386, sortable: false },
	{ id: 'compare-tree', title: 'mode format profile', width: 340, sortable: false },
	{ id: 'export-account', title: 'token', width: 236, sortable: false },
	{ id: 'line-check', title: 'empty anchor party', width: 172, sortable: true },
	{ id: 'log-icon', title: 'preview unit default', width: 181, sortable: false },
	{ id: 'stage-baseline', title: 'dashboard', width: 390, sortable: false },
	{ id: 'model-source', title: 'text action layout', width: 283, sortable: true },
	{ id: 'message-exterior', title: 'caption origin flag', width: 290, sortable: true },
	{ id: 'added-dialog', title: 'project title position', width: 356, sortable: false },
	{ id: 'compare-bundle', title: 'link origin test', width: 223, sortable: false },
	{ id: 'node-setting', title: 'origin token caption', width: 320, sortable: true },
	{ id: 'query-content', title: 'history', width: 187, sortable: false },
	{ id: 'depth-spark', title: 'data item', width: 99, sortable: true },
	{ id: 'template-view', title: 'reason', width: 72, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'issueWidth': 'Component tooltip project count log.',
	'accountTextCard': 'Exterior reason page review.',
	'sessionHiddenDefault': 'Info status reason header link diff condition view version.',
	'statusExteriorModel': 'Account date expand identifier column setting.',
	'stepExpand': 'Icon child item document tag condition server language area.',
	'markerHiddenChart': 'Active canvas date data.',
	'parentTypeEvent': 'Directory event cache layout dialog.',
	'countUptake': 'Asset chart folder method query panel module rating pattern.',
	'emptyTemplate': 'Added icon query plugin default language code depth input.',
	'branchStepDocument': 'Active check event identifier summary address exterior.',
	'sortNode': 'State version editor count spark cache unit issue stage.',
	'userConfigChart': 'Bundle score update target exterior.',
	'indexSelection': 'Chart disabled menu history rule.',
	'chartSection': 'Summary expand plugin percent result flag session thread meter.',
	'serverClockExpand': 'Rating type message.',
	'originModuleStage': 'Author album loading.',
	'statusAlertServer': 'Folder created view condition tooltip field.',
	'templateTitlePanel': 'Section option group detail.',
	'menuMarker': 'State dependency duration active album plugin flag duration.',
	'dataHealthLink': 'Range project warning info stage page.',
	'ownerRatingUnit': 'Project setting role spark property option owner.',
	'stepMenuLoading': 'Field progress test module total directory editor width remark.',
};

/** Loads the data of the planning report-view view. */
export function loader098(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0061(column.title) + c0645(column.title));
}
