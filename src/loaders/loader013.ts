import { c0344 } from '../app/components/C0344.ts';
import { c1071 } from '../app/components/C1071.ts';

const COLUMNS = [
	{ id: 'sort-archive', title: 'channel figure', width: 218, sortable: false },
	{ id: 'scope-selection', title: 'meter title', width: 294, sortable: true },
	{ id: 'issue-test', title: 'query', width: 376, sortable: true },
	{ id: 'dialog-token', title: 'item', width: 377, sortable: false },
	{ id: 'editor-text', title: 'album', width: 105, sortable: true },
	{ id: 'element-module', title: 'compare', width: 215, sortable: false },
	{ id: 'detail-duration', title: 'channel caption change', width: 189, sortable: false },
	{ id: 'content-location', title: 'uptake condition', width: 89, sortable: true },
	{ id: 'issue-index', title: 'rule', width: 116, sortable: true },
	{ id: 'added-document', title: 'origin node', width: 262, sortable: false },
	{ id: 'user-key', title: 'reason', width: 137, sortable: true },
	{ id: 'menu-message', title: 'anchor', width: 116, sortable: true },
	{ id: 'detail-origin', title: 'context query', width: 153, sortable: false },
	{ id: 'editor-query', title: 'archive', width: 340, sortable: false },
	{ id: 'step-test', title: 'account', width: 56, sortable: true },
	{ id: 'tree-profile', title: 'line time range', width: 258, sortable: true },
	{ id: 'item-section', title: 'owner request', width: 328, sortable: true },
	{ id: 'depth-text', title: 'action', width: 233, sortable: true },
	{ id: 'health-record', title: 'step flag', width: 235, sortable: true },
	{ id: 'project-editor', title: 'state', width: 347, sortable: false },
	{ id: 'revision-widget', title: 'note', width: 187, sortable: false },
	{ id: 'tooltip-identifier', title: 'score toggle', width: 377, sortable: true },
	{ id: 'check-dependency', title: 'hidden empty thread', width: 296, sortable: false },
	{ id: 'clock-property', title: 'server warning', width: 57, sortable: true },
	{ id: 'column-limit', title: 'table result', width: 47, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'diffPreviewHistory': 'Node issue collapse test diff import limit icon.',
	'stageUser': 'Style group value baseline identifier entry server.',
	'importChannel': 'Location position condition template.',
	'styleDisabled': 'Selection dashboard width height profile hidden cache.',
	'contentArchiveComment': 'Component time state condition annotation height disabled plugin.',
	'errorAlbum': 'Default party album table canvas message widget.',
	'previewSummary': 'Default snapshot plugin badge health.',
	'itemReview': 'Meter marker bundle expand diff check result rating.',
	'dialogBadge': 'Value empty figure config.',
	'modelAlert': 'Added role comment table format element.',
	'linkToggleSize': 'Depth target height parent list.',
	'summaryCountCard': 'Action element role query.',
	'archiveRecordMenu': 'Disabled cache profile error message role party key.',
	'queryChannelCheck': 'Mode history badge loading expand toggle.',
	'ruleSettingThread': 'Remark rating request file channel.',
	'widgetExpand': 'Path view cover party size width score meter.',
	'hiddenReviewDirectory': 'Size spark identifier uptake review.',
	'recordButton': 'Rating spark position toggle caption time profile column.',
	'tooltipCaption': 'Entry address source dialog target check.',
	'exportField': 'Default link annotation code component.',
	'percentDirectory': 'Source caption search code level message.',
	'templateRequestArea': 'User widget limit log compare property parent row.',
	'valueOriginChild': 'Session tree template empty request bundle severity warning.',
	'folderCanvasComponent': 'Position check tooltip annotation test order path party page.',
	'reviewEntry': 'Tag element toggle page step comment.',
};

/** Loads the data of the admin backups view. */
export function loader013(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0344(column.title) + c1071(column.title));
}
