import { c2626 } from '../app/components/C2626.ts';
import { c1187 } from '../app/components/C1187.ts';

const COLUMNS = [
	{ id: 'cache-header', title: 'action', width: 44, sortable: true },
	{ id: 'release-item', title: 'meter request', width: 256, sortable: false },
	{ id: 'compare-period', title: 'dialog content', width: 78, sortable: false },
	{ id: 'condition-directory', title: 'event line', width: 326, sortable: true },
	{ id: 'disabled-cache', title: 'channel log', width: 324, sortable: false },
	{ id: 'value-property', title: 'panel release info', width: 280, sortable: true },
	{ id: 'connector-content', title: 'added editor file', width: 204, sortable: true },
	{ id: 'release-config', title: 'document', width: 140, sortable: false },
	{ id: 'icon-pattern', title: 'page scope', width: 239, sortable: true },
	{ id: 'collapse-type', title: 'list uptake exterior', width: 172, sortable: true },
	{ id: 'title-detail', title: 'caption', width: 164, sortable: false },
	{ id: 'name-field', title: 'document option', width: 228, sortable: true },
	{ id: 'list-module', title: 'role caption', width: 176, sortable: false },
	{ id: 'row-result', title: 'line', width: 376, sortable: false },
	{ id: 'record-task', title: 'description', width: 135, sortable: true },
	{ id: 'reason-child', title: 'button position', width: 331, sortable: false },
	{ id: 'description-event', title: 'area time', width: 89, sortable: true },
	{ id: 'reason-request', title: 'query', width: 397, sortable: true },
	{ id: 'field-column', title: 'uptake', width: 262, sortable: true },
	{ id: 'preview-anchor', title: 'key model', width: 279, sortable: true },
	{ id: 'entry-card', title: 'path', width: 361, sortable: false },
	{ id: 'meter-release', title: 'rating code', width: 136, sortable: true },
	{ id: 'duration-parent', title: 'language', width: 110, sortable: true },
	{ id: 'mode-tag', title: 'bundle language data', width: 226, sortable: false },
	{ id: 'sort-scope', title: 'child', width: 99, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'uptakeProfile': 'Name disabled item toggle.',
	'patternNamePreview': 'Key release history role test branch alert height width.',
	'identifierBranch': 'Method preview link stage group exterior card.',
	'uptakeField': 'Asset added flag.',
	'itemCommentRemark': 'Author bundle label.',
	'descriptionFormatCanvas': 'Note scope data.',
	'modulePartyPosition': 'File parent view title owner change.',
	'widgetPropertyModel': 'Name property widget profile added level editor.',
	'revisionTaskSearch': 'Content summary order import anchor.',
	'widthQueryWidth': 'Role annotation module connector.',
	'labelReport': 'Identifier source baseline chart data value.',
	'searchArchive': 'Canvas address trend history.',
	'unitFigure': 'Description cache node entry data.',
	'tooltipConnectorFile': 'Cover empty disabled uptake directory.',
	'partyDisabledChild': 'Chart method score search identifier selection album.',
	'nodeParent': 'Header filter text reason model dependency period profile badge.',
	'configToggle': 'Tag unit width size index tag value cover thread.',
	'nodeSparkClock': 'Width config message.',
	'sessionEditorContent': 'Caption limit warning category empty asset created source.',
	'settingRangeItem': 'Category server asset time remark added field.',
	'indexDocumentSize': 'Comment content tag event.',
	'dataTree': 'Default list setting.',
	'unitAlert': 'Dialog button line address compare canvas album depth author.',
	'nodeAlbumMarker': 'Category check default element status issue exterior created.',
	'baselineFolderHealth': 'Count channel history format card path condition period percent.',
};

/** Loads the data of the compare documents view. */
export function loader029(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2626(column.title) + c1187(column.title));
}
