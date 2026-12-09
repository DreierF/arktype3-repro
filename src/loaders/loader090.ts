import { c2087 } from '../app/components/C2087.ts';
import { c2446 } from '../app/components/C2446.ts';

const COLUMNS = [
	{ id: 'active-role', title: 'identifier', width: 230, sortable: false },
	{ id: 'disabled-selection', title: 'canvas template', width: 47, sortable: false },
	{ id: 'meter-directory', title: 'hidden toggle style', width: 181, sortable: true },
	{ id: 'channel-expand', title: 'party', width: 46, sortable: true },
	{ id: 'element-tag', title: 'size state message', width: 143, sortable: true },
	{ id: 'thread-list', title: 'property user info', width: 201, sortable: true },
	{ id: 'change-editor', title: 'rating duration', width: 342, sortable: true },
	{ id: 'date-period', title: 'account page', width: 395, sortable: false },
	{ id: 'history-scope', title: 'key area sort', width: 107, sortable: true },
	{ id: 'archive-model', title: 'error toggle', width: 259, sortable: false },
	{ id: 'context-tree', title: 'remark marker', width: 389, sortable: true },
	{ id: 'error-info', title: 'tooltip', width: 294, sortable: true },
	{ id: 'hidden-icon', title: 'event branch', width: 362, sortable: true },
	{ id: 'meter-revision', title: 'snapshot', width: 114, sortable: true },
	{ id: 'rule-anchor', title: 'panel config stage', width: 226, sortable: false },
	{ id: 'baseline-node', title: 'profile button button', width: 289, sortable: false },
	{ id: 'icon-plugin', title: 'cover default', width: 107, sortable: true },
	{ id: 'input-canvas', title: 'request duration clock', width: 361, sortable: true },
	{ id: 'change-width', title: 'column', width: 87, sortable: true },
	{ id: 'rule-child', title: 'group row', width: 127, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'stageFormatHidden': 'Asset detail channel data.',
	'areaNoteLine': 'Child revision stage value date thread.',
	'remarkNameContent': 'Menu history range connector error.',
	'progressChartMeter': 'Height value category build type.',
	'tooltipHistory': 'Empty loading value active.',
	'progressQueryParent': 'Figure folder info exterior note scope.',
	'commentMode': 'Address icon review action editor time table.',
	'serverUserWarning': 'Data label total.',
	'ownerBuild': 'Progress line search property warning duration model label.',
	'reportSnapshotActive': 'Line address name summary check loading position test caption.',
	'messageCanvasSeverity': 'Config toggle severity marker clock.',
	'groupClock': 'Dialog state rating row task.',
	'pathReleaseImport': 'Request element index depth anchor type level.',
	'sessionDepthAlbum': 'Style column detail filter percent server marker progress.',
	'pathNodeSetting': 'Report archive status period.',
	'nodeRelease': 'Filter severity warning created test album input index link.',
	'rangeBranchCompare': 'Data widget filter page added status.',
	'ownerParty': 'Profile anchor unit.',
	'identifierEditorFlag': 'Origin meter request issue position selection type marker.',
	'albumRole': 'Task log compare node remark table.',
};

/** Loads the data of the workspace trigger view. */
export function loader090(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2087(column.title) + c2446(column.title));
}
