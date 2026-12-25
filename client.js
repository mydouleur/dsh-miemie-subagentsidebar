window.__ModuleLoader__.load({
	id: "dsh-miemie-subagentsidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react_jsx_runtime = require("react/jsx-runtime");
		// src/client/locale-dicts.ts
		/** Localized view strings (zh + en), MIT attribution: Copyright (c) 2026 dsh-external. */
		const zh = {
			"catalogLoadFailed": "{count} 个分支加载失败",
			"copied": "已复制",
			"copy": "复制",
			"loading": "加载中…",
			"refresh": "刷新",
			"retry": "重试",
			"subagent": "子代理树",
			"subagentCount": "{count} 个子代理",
			"subagentCountRunning": "{count} 个子代理 · {running} 运行中",
			"subagentEmpty": "暂无子代理",
			"subagentInactive": "空闲",
			"subagentMainAgent": "主代理",
			"subagentModeContinuable": "可续接",
			"subagentModeOneShot": "一次性",
			"subagentThinking": "思考中…",
			"tasksCanvasHint": "平移：滚动滚轮或拖动空白处 · 围绕指针缩放：Ctrl + 滚轮或双指捏合 · + / − 每次调整 10 个百分点",
			"tasksFoldCollapse": "折叠已完成的节点",
			"tasksFoldCompleted": "✓ {count} 已完成",
			"tasksFoldExpand": "展开已完成的节点",
			"tasksFoldExpandShort": "展开",
			"tasksFoldIdle": "{count} 待命",
			"tasksFoldIdleGroup": "{count} 个待命",
			"tasksFoldOne": "收进已完成聚合",
			"tasksKindSubagent": "子代理",
			"tasksKindTeammate": "成员",
			"tasksKindWorkflow": "工作流",
			"tasksNodeDetail": "节点详情",
			"tasksNodeDuration": "耗时",
			"tasksNodeJump": "查看转录",
			"tasksNodeMode": "模式",
			"tasksNodeModel": "模型",
			"tasksNodeOpenMain": "在主窗口中打开",
			"tasksNodeState": "状态",
			"tasksNodeTasks": "共享任务",
			"tasksNodeTeamRole": "团队角色",
			"tasksNodeTokens": "Token 用量",
			"tasksStateDone": "已完成",
			"tasksStateError": "出错",
			"tasksStateIdle": "待命",
			"tasksStateRunning": "运行中",
			"tasksTreeCollapseAll": "全部收起",
			"tasksTreeCollapseRow": "收起子级",
			"tasksTreeExpandAll": "全部展开",
			"tasksTreeExpandRow": "展开子级",
			"tasksViewGraph": "工作流图",
			"tasksViewSwitchToGraph": "切换为工作流图",
			"tasksViewSwitchToTree": "切换为树状图",
			"tasksViewTree": "树状图",
			"tasksZoomFit": "适应画布",
			"tasksZoomIn": "放大",
			"tasksZoomOut": "缩小",
			"teamTaskActions": "任务操作",
			"teamTaskBlocked": "阻塞",
			"teamTaskBlockedBy": "被阻塞",
			"teamTaskCancel": "取消",
			"teamTaskClaim": "认领",
			"teamTaskComplete": "完成",
			"teamTaskCompleted": "已完成",
			"teamTaskConflict": "任务已被他人修改，已刷新",
			"teamTaskCreate": "新建任务",
			"teamTaskDelete": "删除",
			"teamTaskDeleteConfirm": "确认删除",
			"teamTaskDeleted": "已删除",
			"teamTaskDescription": "描述",
			"teamTaskDescriptionPlaceholder": "补充说明（可选）",
			"teamTaskDetail": "任务详情",
			"teamTaskEdit": "编辑",
			"teamTaskError": "操作失败：{message}",
			"teamTaskInProgress": "进行中",
			"teamTaskNoDescription": "暂无描述，点击「编辑」补充",
			"teamTaskOwner": "负责人",
			"teamTaskPending": "待办",
			"teamTaskReopen": "重开",
			"teamTaskSave": "保存",
			"teamTaskSubject": "标题",
			"teamTaskSubjectPlaceholder": "一句话说明要做什么",
			"teamTaskUnowned": "未认领",
			"teamTasksEmpty": "暂无共享任务",
			"panel.title": "子代理树",
			"panel.description": "实时查看子智能体树状拓扑、当前工具与最新输出，点击节点直接打开对话",
			"workflowCancelled": "已取消",
			"workflowCompleted": "已完成",
			"workflowFailed": "失败",
			"workflowMembers": "{done}/{total} 成员",
			"workflowPhaseUnnamed": "未命名阶段",
			"workflowRun": "工作流",
			"workflowRunning": "进行中"
		};
		const en = {
			"catalogLoadFailed": "{count} branches failed to load",
			"copied": "Copied",
			"copy": "Copy",
			"loading": "Loading…",
			"refresh": "Refresh",
			"retry": "Retry",
			"subagent": "Subagent tree",
			"subagentCount": "{count} subagents",
			"subagentCountRunning": "{count} subagents · {running} running",
			"subagentEmpty": "No subagents",
			"subagentInactive": "Inactive",
			"subagentMainAgent": "Main agent",
			"subagentModeContinuable": "Continuable",
			"subagentModeOneShot": "One-shot",
			"subagentThinking": "Thinking…",
			"tasksCanvasHint": "Scroll or drag the background to pan · Ctrl + scroll or pinch to zoom at the pointer · +/−: 10 percentage points per click",
			"tasksFoldCollapse": "Collapse the completed nodes",
			"tasksFoldCompleted": "✓ {count} completed",
			"tasksFoldExpand": "Expand the completed nodes",
			"tasksFoldExpandShort": "Expand",
			"tasksFoldIdle": "Idle {count}",
			"tasksFoldIdleGroup": "{count} waiting",
			"tasksFoldOne": "Fold into completed",
			"tasksKindSubagent": "subagent",
			"tasksKindTeammate": "Teammate",
			"tasksKindWorkflow": "Workflow",
			"tasksNodeDetail": "Node detail",
			"tasksNodeDuration": "Duration",
			"tasksNodeJump": "Open transcript",
			"tasksNodeMode": "Mode",
			"tasksNodeModel": "Model",
			"tasksNodeOpenMain": "Open in the main window",
			"tasksNodeState": "State",
			"tasksNodeTasks": "Shared tasks",
			"tasksNodeTeamRole": "Team role",
			"tasksNodeTokens": "Tokens",
			"tasksStateDone": "Done",
			"tasksStateError": "Error",
			"tasksStateIdle": "Idle",
			"tasksStateRunning": "Running",
			"tasksTreeCollapseAll": "Collapse all",
			"tasksTreeCollapseRow": "Collapse children",
			"tasksTreeExpandAll": "Expand all",
			"tasksTreeExpandRow": "Expand children",
			"tasksViewGraph": "Workflow graph",
			"tasksViewSwitchToGraph": "Switch to the workflow graph",
			"tasksViewSwitchToTree": "Switch to the tree",
			"tasksViewTree": "Tree",
			"tasksZoomFit": "Fit to canvas",
			"tasksZoomIn": "Zoom in",
			"tasksZoomOut": "Zoom out",
			"teamTaskActions": "Task actions",
			"teamTaskBlocked": "Blocked",
			"teamTaskBlockedBy": "Blocked by",
			"teamTaskCancel": "Cancel",
			"teamTaskClaim": "Claim",
			"teamTaskComplete": "Complete",
			"teamTaskCompleted": "Completed",
			"teamTaskConflict": "The task changed elsewhere; refreshed",
			"teamTaskCreate": "New task",
			"teamTaskDelete": "Delete",
			"teamTaskDeleteConfirm": "Confirm delete",
			"teamTaskDeleted": "Deleted",
			"teamTaskDescription": "Description",
			"teamTaskDescriptionPlaceholder": "Extra context (optional)",
			"teamTaskDetail": "Task detail",
			"teamTaskEdit": "Edit",
			"teamTaskError": "Operation failed: {message}",
			"teamTaskInProgress": "In progress",
			"teamTaskNoDescription": "No description yet — click Edit to add one",
			"teamTaskOwner": "Owner",
			"teamTaskPending": "Pending",
			"teamTaskReopen": "Reopen",
			"teamTaskSave": "Save",
			"teamTaskSubject": "Subject",
			"teamTaskSubjectPlaceholder": "One line describing the work",
			"teamTaskUnowned": "Unclaimed",
			"teamTasksEmpty": "No shared tasks yet",
			"panel.title": "Subagent tree",
			"panel.description": "Live subagent tree and topology with tool and output summaries",
			"workflowCancelled": "Cancelled",
			"workflowCompleted": "Completed",
			"workflowFailed": "Failed",
			"workflowMembers": "{done}/{total} members",
			"workflowPhaseUnnamed": "Unnamed phase",
			"workflowRun": "Workflow",
			"workflowRunning": "Running"
		};
		// src/client/locale.ts
		let localeService;
		function attachLocale(service) {
			localeService = service;
		}
		function activeLocale() {
			return localeService?.getSnapshot().active ?? (typeof navigator !== "undefined" ? navigator.language : "") ?? "en";
		}
		function isZh() {
			return activeLocale().toLowerCase().startsWith("zh");
		}
		/** Re-render hook for non-slot-owned module helpers that read module-level t(). */
		function useLocaleRevision() {
			const [rev, setRev] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				const service = localeService;
				if (service?.subscribe === void 0) return void 0;
				return service.subscribe(() => {
					setRev((r) => r + 1);
				});
			}, []);
			return localeService?.getSnapshot().revision ?? 0;
		}
		function t(key, params) {
			let text = (activeLocale().toLowerCase().startsWith("zh") ? zh : en)[key] ?? en[key] ?? zh[key] ?? key;
			if (params !== void 0) for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value));
			return text;
		}
		function chatT(key, params) {
			const service = localeService;
			if (service === void 0) return void 0;
			try {
				const translate = service.bind?.("chat");
				if (typeof translate !== "function") return void 0;
				const text = translate(key, params);
				return typeof text === "string" && text !== "" && text !== key ? text : void 0;
			} catch {
				return;
			}
		}
		function localeSignature() {
			const snap = localeService?.getSnapshot();
			return `${activeLocale()}:${snap?.revision ?? 0}`;
		}
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\graph-canvas.module.css.mjs
		const rawCss$6 = ".mmst_graphView_NQ3YKW{flex-direction:column;flex:1;min-height:0;display:flex;position:relative;overflow:hidden}.mmst_canvas_NQ3YKW{cursor:grab;touch-action:none;user-select:none;background-image:radial-gradient(circle, var(--dsw-alias-border-l1) .6px, transparent .6px);background-position:0 0;background-size:16px 16px;position:absolute;inset:0}.mmst_canvasDragging_NQ3YKW{cursor:grabbing}.mmst_canvasInner_NQ3YKW{transform-origin:0 0;position:absolute;top:0;left:0}.mmst_edges_NQ3YKW{pointer-events:none;position:absolute;top:0;left:0;overflow:visible}.mmst_edge_NQ3YKW{fill:none;stroke:var(--dsw-alias-label-tertiary);stroke-width:1.5px;stroke-linecap:round}.mmst_edgeTeam_NQ3YKW{stroke:var(--dsw-alias-state-business-primary);stroke-dasharray:3 3;opacity:.9}.mmst_edgeWorkflow_NQ3YKW{stroke:var(--dsw-alias-state-business-primary);opacity:.9}.mmst_edgeFold_NQ3YKW{stroke-dasharray:1 4;opacity:.5}.mmst_phaseFrame_NQ3YKW{border:1px dashed var(--dsw-alias-border-l2);pointer-events:none;border-radius:4px;position:absolute}.mmst_phaseFrame0_NQ3YKW{border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 42%, transparent)}.mmst_phaseFrame1_NQ3YKW{border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent)}.mmst_phaseFrame2_NQ3YKW{border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 27%, transparent)}.mmst_phaseFrame3_NQ3YKW{border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 21%, transparent)}.mmst_phaseLabel_NQ3YKW{background:var(--dsw-alias-bg-layer-1);font-family:var(--ds-font-family-code,monospace);letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);padding:0 5px;font-size:10px;position:absolute;top:-7px;left:8px}.mmst_node_NQ3YKW{box-sizing:border-box;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);cursor:pointer;border-radius:8px;flex-direction:column;padding:0;animation:.3s cubic-bezier(.2,.9,.25,1.06) backwards mmst_dsh-card-in_NQ3YKW;display:flex;position:absolute;overflow:hidden}.mmst_node_NQ3YKW:hover{background:var(--dsw-alias-interactive-bg-hover)}.mmst_nodeCurrent_NQ3YKW{border-color:var(--dsw-alias-state-business-primary);border-width:2px}.mmst_nodeTeam_NQ3YKW{border-color:var(--dsw-alias-state-business-primary)}.mmst_nodeWorkflow_NQ3YKW{border-color:var(--dsw-alias-state-business-primary);background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, var(--dsw-alias-bg-layer-1))}.mmst_nodeSettled_NQ3YKW{opacity:.62}.mmst_nodeSettled_NQ3YKW:has([data-model]){opacity:.85}.mmst_nodeError_NQ3YKW{border-color:var(--dsw-alias-state-error-primary)}.mmst_nodeFold_NQ3YKW{border:1px dashed var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base)}.mmst_nodeFold_NQ3YKW:hover{border-color:var(--dsw-alias-label-primary)}@keyframes mmst_dsh-card-in_NQ3YKW{0%{opacity:0;transform:translateY(10px)scale(.88)}60%{opacity:1}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.mmst_node_NQ3YKW{animation:none}}";
		var graph_canvas_module_css_default = {
			"phaseFrame0": "mmst_phaseFrame0_NQ3YKW",
			"canvasInner": "mmst_canvasInner_NQ3YKW",
			"phaseFrame": "mmst_phaseFrame_NQ3YKW",
			"phaseFrame3": "mmst_phaseFrame3_NQ3YKW",
			"nodeSettled": "mmst_nodeSettled_NQ3YKW",
			"phaseLabel": "mmst_phaseLabel_NQ3YKW",
			"canvasDragging": "mmst_canvasDragging_NQ3YKW",
			"phaseFrame1": "mmst_phaseFrame1_NQ3YKW",
			"edgeFold": "mmst_edgeFold_NQ3YKW",
			"dsh-card-in": "mmst_dsh-card-in_NQ3YKW",
			"edge": "mmst_edge_NQ3YKW",
			"edges": "mmst_edges_NQ3YKW",
			"nodeFold": "mmst_nodeFold_NQ3YKW",
			"graphView": "mmst_graphView_NQ3YKW",
			"edgeWorkflow": "mmst_edgeWorkflow_NQ3YKW",
			"nodeError": "mmst_nodeError_NQ3YKW",
			"canvas": "mmst_canvas_NQ3YKW",
			"nodeTeam": "mmst_nodeTeam_NQ3YKW",
			"nodeWorkflow": "mmst_nodeWorkflow_NQ3YKW",
			"phaseFrame2": "mmst_phaseFrame2_NQ3YKW",
			"edgeTeam": "mmst_edgeTeam_NQ3YKW",
			"node": "mmst_node_NQ3YKW",
			"nodeCurrent": "mmst_nodeCurrent_NQ3YKW"
		};
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\task-card.module.css.mjs
		const rawCss$5 = ".mmst_cardTop_OQ10QG{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, var(--dsw-alias-bg-layer-1));flex-direction:column;flex:1;gap:2px;min-width:0;padding:6px 8px 5px;display:flex;position:relative}.mmst_cardTop_OQ10QG.mmst_depth0_OQ10QG{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, var(--dsw-alias-bg-layer-1))}.mmst_cardTop_OQ10QG.mmst_depth1_OQ10QG{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1))}.mmst_cardTop_OQ10QG.mmst_depth2_OQ10QG{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 5%, var(--dsw-alias-bg-layer-1))}.mmst_cardTop_OQ10QG.mmst_depth3_OQ10QG{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 3.5%, var(--dsw-alias-bg-layer-1))}.mmst_cardBadges_OQ10QG{align-items:center;gap:4px;min-width:0;display:flex}.mmst_kindBadge_OQ10QG{border:1px solid var(--dsw-alias-border-l2);font:var(--dsw-font-xxxs-11);color:var(--dsw-alias-label-secondary);border-radius:2px;flex:none;padding:0 4px}.mmst_kindChip_OQ10QG{max-width:46%;font:var(--dsw-font-xxxs-11);color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;flex:none;overflow:hidden}.mmst_phaseBadge_OQ10QG{max-width:62%;font:var(--dsw-font-xxxs-11);white-space:nowrap;text-overflow:ellipsis;border:1px solid;border-radius:2px;flex:none;padding:0 4px;overflow:hidden}.mmst_phase0_OQ10QG{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 45%, transparent)}.mmst_phase1_OQ10QG{color:color-mix(in srgb, var(--dsw-alias-label-primary) 78%, transparent);border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 38%, transparent)}.mmst_phase2_OQ10QG{color:color-mix(in srgb, var(--dsw-alias-label-primary) 58%, transparent);border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent)}.mmst_phase3_OQ10QG{color:color-mix(in srgb, var(--dsw-alias-label-primary) 42%, transparent);border-color:color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent)}.mmst_cardName_OQ10QG{-webkit-line-clamp:2;overflow-wrap:anywhere;font:var(--dsw-font-xxs-strong-12);color:var(--dsw-alias-label-primary);-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.mmst_cardNamePlain_OQ10QG{-webkit-line-clamp:1;font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-secondary)}.mmst_cardText_OQ10QG{overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary);-webkit-box-orient:vertical;margin-top:2px;font-size:10px;line-height:1.3;display:-webkit-box;overflow:hidden}.mmst_cardMeta_OQ10QG{font:var(--dsw-font-xxxs-11);font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.mmst_modelText_OQ10QG{color:var(--dsw-alias-label-primary)}.mmst_cardBar_OQ10QG{border-top:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);height:22px;font:var(--dsw-font-xxxs-11);color:var(--dsw-alias-label-secondary);flex:none;align-items:center;gap:5px;padding:0 6px 0 8px;display:flex;position:relative;overflow:hidden}.mmst_cardBar_OQ10QG[data-running=true]:after{content:\"\";background-image:linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 18%, transparent) 50%, transparent 100%);pointer-events:none;width:100%;animation:1.5s cubic-bezier(.33,0,.67,1) infinite mmst_dsh-tasks-bar-sweep_OQ10QG;position:absolute;top:0;bottom:0;left:0;transform:translate(-100%)}@keyframes mmst_dsh-tasks-bar-sweep_OQ10QG{0%{transform:translate(-100%)}66.6667%,to{transform:translate(100%)}}@media (prefers-reduced-motion:reduce){.mmst_cardBar_OQ10QG[data-running=true]:after{opacity:0;animation:none}}.mmst_barDot_OQ10QG{flex:none}.mmst_barState_OQ10QG{color:var(--dsw-alias-label-secondary);flex:none}.mmst_barActivity_OQ10QG{min-width:0;color:var(--dsw-alias-state-business-primary);white-space:nowrap;text-overflow:ellipsis;flex:1;overflow:hidden}.mmst_barFoldGlyph_OQ10QG{color:var(--dsw-alias-label-tertiary);flex:none;align-items:center;display:inline-flex}.mmst_barAction_OQ10QG{min-width:0;color:var(--dsw-alias-state-business-primary);white-space:nowrap;text-overflow:ellipsis;flex:1;overflow:hidden}.mmst_barError_OQ10QG{color:var(--dsw-alias-state-error-primary);flex:none}.mmst_barFold_OQ10QG{width:16px;height:16px;color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;border-radius:2px;flex:none;justify-content:center;align-items:center;margin-left:auto;padding:0;display:inline-flex}.mmst_barFold_OQ10QG:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.mmst_nodeMeta_OQ10QG{font:var(--dsw-font-xxxs-11);font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;margin-top:2px;overflow:hidden}.mmst_taskLine_OQ10QG{cursor:pointer;min-width:0;color:var(--dsw-alias-label-secondary);white-space:nowrap;align-items:center;gap:4px;margin-top:3px;font-size:10px;line-height:1.3;display:flex;overflow:hidden}.mmst_taskGlyph_OQ10QG{color:var(--dsw-alias-state-business-primary);flex:none;display:inline-flex}.mmst_taskLine_OQ10QG:hover .mmst_taskSubject_OQ10QG{color:var(--dsw-alias-label-primary)}.mmst_taskLine_OQ10QG:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:1px;border-radius:2px}.mmst_taskSubject_OQ10QG{text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}.mmst_taskState_OQ10QG{font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-label-tertiary);flex:none;font-size:10px}.mmst_taskMore_OQ10QG{border:1px solid var(--dsw-alias-border-l2);font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-label-tertiary);border-radius:2px;flex:none;padding:0 3px;font-size:10px}.mmst_live_OQ10QG{min-width:0;font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-state-business-primary);white-space:nowrap;align-items:center;gap:4px;margin-top:3px;font-size:10px;line-height:1.3;display:flex;overflow:hidden}.mmst_liveGlyph_OQ10QG{border:1px solid;border-radius:2px;flex:none;justify-content:center;align-items:center;width:11px;height:11px;display:inline-flex}.mmst_liveTool_OQ10QG{flex:none}.mmst_liveText_OQ10QG{color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;margin-top:2px;font-size:10px;overflow:hidden}.mmst_controls_OQ10QG{z-index:6;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:3px;flex-direction:row;align-items:center;display:flex;position:absolute;bottom:10px;right:10px;overflow:hidden}.mmst_controlBtn_OQ10QG{box-sizing:border-box;min-width:28px;height:28px;color:var(--dsw-alias-label-secondary);font-family:var(--ds-font-family-code,monospace);cursor:pointer;background:0 0;border:none;border-radius:0;justify-content:center;align-items:center;padding:0 4px;font-size:12px;line-height:1;display:inline-flex}.mmst_controlBtn_OQ10QG+.mmst_controlBtn_OQ10QG,.mmst_controlZoomLevel_OQ10QG+.mmst_controlBtn_OQ10QG,.mmst_controlBtn_OQ10QG+.mmst_controlZoomLevel_OQ10QG{border-left:1px solid var(--dsw-alias-border-l2)}.mmst_controlBtn_OQ10QG:hover{color:var(--dsw-alias-label-primary)}.mmst_controlBtnActive_OQ10QG{color:var(--dsw-alias-state-business-primary)}.mmst_controlText_OQ10QG{box-sizing:border-box;height:28px;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxxs-11);white-space:nowrap;cursor:pointer;background:0 0;border:none;border-radius:0;justify-content:center;align-items:center;padding:0 8px;display:inline-flex}.mmst_controlText_OQ10QG:hover{color:var(--dsw-alias-label-primary)}.mmst_controlZoomLevel_OQ10QG{box-sizing:border-box;min-width:36px;height:28px;font-family:var(--ds-font-family-code,monospace);font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary);justify-content:center;align-items:center;padding:0 5px;font-size:10px;display:inline-flex}";
		var task_card_module_css_default = {
			"depth1": "mmst_depth1_OQ10QG",
			"phase2": "mmst_phase2_OQ10QG",
			"controlBtnActive": "mmst_controlBtnActive_OQ10QG",
			"liveText": "mmst_liveText_OQ10QG",
			"barActivity": "mmst_barActivity_OQ10QG",
			"barDot": "mmst_barDot_OQ10QG",
			"taskLine": "mmst_taskLine_OQ10QG",
			"phase3": "mmst_phase3_OQ10QG",
			"controlBtn": "mmst_controlBtn_OQ10QG",
			"nodeMeta": "mmst_nodeMeta_OQ10QG",
			"barState": "mmst_barState_OQ10QG",
			"cardText": "mmst_cardText_OQ10QG",
			"liveGlyph": "mmst_liveGlyph_OQ10QG",
			"depth3": "mmst_depth3_OQ10QG",
			"depth0": "mmst_depth0_OQ10QG",
			"depth2": "mmst_depth2_OQ10QG",
			"cardBar": "mmst_cardBar_OQ10QG",
			"live": "mmst_live_OQ10QG",
			"controls": "mmst_controls_OQ10QG",
			"dsh-tasks-bar-sweep": "mmst_dsh-tasks-bar-sweep_OQ10QG",
			"cardBadges": "mmst_cardBadges_OQ10QG",
			"cardTop": "mmst_cardTop_OQ10QG",
			"liveTool": "mmst_liveTool_OQ10QG",
			"controlZoomLevel": "mmst_controlZoomLevel_OQ10QG",
			"controlText": "mmst_controlText_OQ10QG",
			"cardMeta": "mmst_cardMeta_OQ10QG",
			"phase0": "mmst_phase0_OQ10QG",
			"kindChip": "mmst_kindChip_OQ10QG",
			"kindBadge": "mmst_kindBadge_OQ10QG",
			"barFoldGlyph": "mmst_barFoldGlyph_OQ10QG",
			"taskMore": "mmst_taskMore_OQ10QG",
			"cardNamePlain": "mmst_cardNamePlain_OQ10QG",
			"phase1": "mmst_phase1_OQ10QG",
			"phaseBadge": "mmst_phaseBadge_OQ10QG",
			"taskState": "mmst_taskState_OQ10QG",
			"modelText": "mmst_modelText_OQ10QG",
			"taskSubject": "mmst_taskSubject_OQ10QG",
			"barFold": "mmst_barFold_OQ10QG",
			"taskGlyph": "mmst_taskGlyph_OQ10QG",
			"cardName": "mmst_cardName_OQ10QG",
			"barError": "mmst_barError_OQ10QG",
			"barAction": "mmst_barAction_OQ10QG"
		};
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\tasks-canvas.module.css.mjs
		const rawCss$4 = ".mmst_loading_dHMTUa{z-index:1;pointer-events:none;font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-tertiary);justify-content:center;align-items:center;gap:6px;display:flex;position:absolute;inset:0}";
		var tasks_canvas_module_css_default = { "loading": "mmst_loading_dHMTUa" };
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\tasks-tree.module.css.mjs
		const rawCss$3 = ".mmst_treeView_YSkZXW{--ds-sidebar-tree-row-padding:3px;--ds-sidebar-tree-line-gap:2px;--ds-sidebar-tree-row-gap:4px;--ds-sidebar-tree-summary-height:calc(18px + var(--ds-sidebar-tree-line-gap) + 14px);scrollbar-width:thin;user-select:none;flex:1;min-height:0;padding:8px 10px 44px;overflow-y:auto}.mmst_treeRow_YSkZXW{padding:var(--ds-sidebar-tree-row-padding) 8px;cursor:pointer;border-radius:4px;align-items:flex-start;gap:7px;display:flex;position:relative}.mmst_treeRow_YSkZXW:hover{background:var(--dsw-alias-interactive-bg-hover)}.mmst_treeRow_YSkZXW:focus-visible{outline:2px solid var(--dsw-alias-interactive-bg-hover-accent);outline-offset:-1px}.mmst_treeRowActive_YSkZXW{background:var(--dsw-alias-interactive-bg-hover)}.mmst_treeRowActive_YSkZXW:before{content:\"\";background:var(--dsw-alias-state-business-primary);border-radius:1px;width:2px;position:absolute;top:4px;bottom:4px;left:0}.mmst_treeRowSettled_YSkZXW{opacity:.62}.mmst_treeRowSettled_YSkZXW:has([data-model]){opacity:.85}.mmst_treeGlyph_YSkZXW{color:var(--dsw-alias-label-tertiary);flex:none;margin-top:3px;display:inline-flex}.mmst_treeDot_YSkZXW{flex:none;margin-top:6px}.mmst_treeKids_YSkZXW{margin-top:var(--ds-sidebar-tree-row-gap);margin-left:11px;padding-left:14px}.mmst_treeView_YSkZXW>.mmst_treeChild_YSkZXW+.mmst_treeChild_YSkZXW,.mmst_treeKids_YSkZXW>.mmst_treeChild_YSkZXW+.mmst_treeChild_YSkZXW{margin-top:var(--ds-sidebar-tree-row-gap)}.mmst_treeDisclosure_YSkZXW{width:16px;height:16px;margin:calc(var(--ds-sidebar-tree-summary-height) / 2 - 8px) 0 0 auto;color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;border-radius:2px;flex:none;justify-content:center;align-self:flex-start;align-items:center;padding:0;display:inline-flex}.mmst_treeDisclosure_YSkZXW:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.mmst_treeChild_YSkZXW{position:relative}.mmst_treeChild_YSkZXW:before{content:\"\";background:var(--dsw-alias-border-l1);width:1px;position:absolute;top:0;bottom:0;left:-14px}.mmst_treeChildLast_YSkZXW:before{height:calc(var(--ds-sidebar-tree-row-padding) + var(--ds-sidebar-tree-summary-height) / 2);bottom:auto}.mmst_treeChip_YSkZXW{max-width:46%;font:var(--dsw-font-xxxs-11);color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;flex:none;overflow:hidden}.mmst_treeContent_YSkZXW{min-width:0;min-height:var(--ds-sidebar-tree-summary-height);flex-direction:column;flex:1;justify-content:center;display:flex}.mmst_treeTitle_YSkZXW{margin-bottom:var(--ds-sidebar-tree-line-gap);font:var(--dsw-font-xxs-strong-12);color:var(--dsw-alias-label-primary);white-space:nowrap;text-overflow:ellipsis;align-items:center;gap:6px;display:flex;overflow:hidden}.mmst_treeMeta_YSkZXW{font:var(--dsw-font-xxxs-11);font-family:var(--ds-font-family-code,monospace);color:var(--dsw-alias-label-secondary);white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.mmst_modelText_YSkZXW{color:var(--dsw-alias-label-primary)}.mmst_treeFoldRow_YSkZXW{border:1px dashed var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);border-radius:4px;margin:2px 0}";
		var tasks_tree_module_css_default = {
			"treeChild": "mmst_treeChild_YSkZXW",
			"treeDisclosure": "mmst_treeDisclosure_YSkZXW",
			"treeRowSettled": "mmst_treeRowSettled_YSkZXW",
			"treeMeta": "mmst_treeMeta_YSkZXW",
			"treeRowActive": "mmst_treeRowActive_YSkZXW",
			"treeRow": "mmst_treeRow_YSkZXW",
			"treeGlyph": "mmst_treeGlyph_YSkZXW",
			"treeContent": "mmst_treeContent_YSkZXW",
			"treeKids": "mmst_treeKids_YSkZXW",
			"treeDot": "mmst_treeDot_YSkZXW",
			"modelText": "mmst_modelText_YSkZXW",
			"treeTitle": "mmst_treeTitle_YSkZXW",
			"treeFoldRow": "mmst_treeFoldRow_YSkZXW",
			"treeChildLast": "mmst_treeChildLast_YSkZXW",
			"treeChip": "mmst_treeChip_YSkZXW",
			"treeView": "mmst_treeView_YSkZXW"
		};
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\subagent-view.module.css.mjs
		const rawCss$2 = ".mmst_subagent_Qpa8ga{flex-direction:column;flex:1;min-width:0;min-height:0;display:flex;position:relative}.mmst_subagentHeader_Qpa8ga{border-bottom:1px solid var(--dsw-alias-border-l1);flex:none;align-items:center;gap:8px;height:36px;padding:0 8px 0 12px;display:flex}.mmst_subagentHeading_Qpa8ga{flex:1;align-items:baseline;gap:5px;min-width:0;display:flex;overflow:hidden}.mmst_subagentTitle_Qpa8ga{font:var(--dsw-font-xxs-strong-12);color:var(--dsw-alias-label-primary);white-space:nowrap;flex:none}.mmst_subagentSubject_Qpa8ga{min-width:0;font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden}.mmst_subagentSep_Qpa8ga{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-tertiary);flex:none}.mmst_subagentCount_Qpa8ga{font:var(--dsw-font-xxxs-11);font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap;flex:none}.mmst_subagentRefresh_Qpa8ga{flex:none}.mmst_subagentEmpty_Qpa8ga{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-label-tertiary);text-align:center;flex-direction:column;gap:2px;padding:16px;display:flex}.mmst_subagentError_Qpa8ga{font:var(--dsw-font-xxs-12);color:var(--dsw-alias-state-error-primary);justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;display:flex}.mmst_subagentErrorRetry_Qpa8ga{flex:none}@media (pointer:coarse),(width<=640px){.mmst_subagentHeader_Qpa8ga{flex-wrap:wrap;gap:4px 8px;height:auto;min-height:44px;padding:4px 8px}.mmst_subagentHeading_Qpa8ga{flex-basis:calc(100% - 52px)}.mmst_subagentCount_Qpa8ga{flex-basis:100%;order:1;padding-bottom:4px}.mmst_subagentError_Qpa8ga{flex-wrap:wrap}}";
		var subagent_view_module_css_default = {
			"subagent": "mmst_subagent_Qpa8ga",
			"subagentHeader": "mmst_subagentHeader_Qpa8ga",
			"subagentError": "mmst_subagentError_Qpa8ga",
			"subagentErrorRetry": "mmst_subagentErrorRetry_Qpa8ga",
			"subagentRefresh": "mmst_subagentRefresh_Qpa8ga",
			"subagentEmpty": "mmst_subagentEmpty_Qpa8ga",
			"subagentHeading": "mmst_subagentHeading_Qpa8ga",
			"subagentSubject": "mmst_subagentSubject_Qpa8ga",
			"subagentCount": "mmst_subagentCount_Qpa8ga",
			"subagentTitle": "mmst_subagentTitle_Qpa8ga",
			"subagentSep": "mmst_subagentSep_Qpa8ga"
		};
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\controls.module.css.mjs
		const rawCss$1 = ".mmst_iconButton_DD3UpG{color:var(--dsw-alias-label-secondary,currentColor);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:6px;flex:none;justify-content:center;align-items:center;padding:0;transition:background-color .12s,color .12s;display:inline-flex}.mmst_iconButton_DD3UpG:hover:not(:disabled){background:var(--dsw-alias-bg-layer-3,#7f7f7f1f);color:var(--dsw-alias-label-primary,currentColor)}.mmst_iconButton_DD3UpG:disabled{opacity:.45;cursor:default}.mmst_sm_DD3UpG{width:24px;height:24px}.mmst_md_DD3UpG{width:28px;height:28px}.mmst_actionButton_DD3UpG{font:var(--dsw-font-xxs-12,12px/1.4 system-ui, sans-serif);cursor:pointer;white-space:nowrap;border-radius:6px;justify-content:center;align-items:center;gap:5px;transition:background-color .12s,border-color .12s;display:inline-flex}.mmst_outline_DD3UpG{border:1px solid var(--dsw-alias-border-l2,#7f7f7f59);background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-primary,currentColor)}.mmst_outline_DD3UpG:hover:not(:disabled){background:var(--dsw-alias-bg-layer-3,#7f7f7f1a)}.mmst_primary_DD3UpG{border:1px solid var(--dsw-alias-state-business-primary,#4d6bfe);background:var(--dsw-alias-state-business-primary,#4d6bfe);color:var(--dsw-alias-text-on-primary,#fff)}.mmst_ghost_DD3UpG{color:var(--dsw-alias-label-secondary,currentColor);background:0 0;border:1px solid #0000}.mmst_ghost_DD3UpG:hover:not(:disabled){background:var(--dsw-alias-bg-layer-3,#7f7f7f1f);color:var(--dsw-alias-label-primary,currentColor)}.mmst_actionButton_DD3UpG:disabled{opacity:.45;cursor:default}.mmst_notice_DD3UpG{font:var(--dsw-font-xxs-12,12px/1.5 system-ui, sans-serif);color:var(--dsw-alias-label-tertiary,currentColor);padding:12px}.mmst_error_DD3UpG{color:var(--dsw-alias-state-error-primary,#e5484d)}.mmst_loading_DD3UpG{color:var(--dsw-alias-label-tertiary,currentColor);font:var(--dsw-font-xxs-12,12px/1.4 system-ui, sans-serif);align-items:center;gap:6px;display:inline-flex}";
		var controls_module_css_default = {
			"error": "mmst_error_DD3UpG",
			"md": "mmst_md_DD3UpG",
			"outline": "mmst_outline_DD3UpG",
			"ghost": "mmst_ghost_DD3UpG",
			"actionButton": "mmst_actionButton_DD3UpG",
			"iconButton": "mmst_iconButton_DD3UpG",
			"sm": "mmst_sm_DD3UpG",
			"notice": "mmst_notice_DD3UpG",
			"loading": "mmst_loading_DD3UpG",
			"primary": "mmst_primary_DD3UpG"
		};
		// \0miemie-css:F:\dsh\dsh-miemie-subagentsidebar\src\client\views\page.module.css.mjs
		const rawCss = ".mmst_page_cls6MG{flex-direction:column;width:100%;height:100%;min-height:0;display:flex;position:relative;overflow:hidden}.mmst_body_cls6MG{flex-direction:column;flex:1;min-height:0;display:flex;position:relative}.mmst_popoverBackdrop_cls6MG{z-index:20;position:absolute;inset:0}.mmst_popover_cls6MG{z-index:21;border:1px solid var(--dsw-alias-border-l2,#7f7f7f4d);background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-base,#fff));width:264px;max-width:calc(100% - 16px);color:var(--dsw-alias-label-primary,currentColor);font:var(--dsw-font-xxs-12,12px/1.5 system-ui, sans-serif);border-radius:8px;flex-direction:column;gap:6px;padding:10px 12px;display:flex;position:absolute;box-shadow:0 8px 28px #00000029}.mmst_popTitle_cls6MG{word-break:break-word;font-weight:600}.mmst_popLine_cls6MG{color:var(--dsw-alias-label-secondary,currentColor);word-break:break-word;font-size:11px;line-height:1.45}.mmst_popActions_cls6MG{flex-wrap:wrap;gap:6px;margin-top:4px;display:flex}";
		var page_module_css_default = {
			"page": "mmst_page_cls6MG",
			"body": "mmst_body_cls6MG",
			"popoverBackdrop": "mmst_popoverBackdrop_cls6MG",
			"popTitle": "mmst_popTitle_cls6MG",
			"popLine": "mmst_popLine_cls6MG",
			"popover": "mmst_popover_cls6MG",
			"popActions": "mmst_popActions_cls6MG"
		};
		// src/client/styles.ts
		const allStyles = [
			rawCss$6,
			rawCss$5,
			rawCss$4,
			rawCss$3,
			rawCss$2,
			rawCss$1,
			rawCss
		].join("\n");
		// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
		function r(e) {
			var t, f, n = "";
			if ("string" == typeof e || "number" == typeof e) n += e;
			else if ("object" == typeof e) if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
			} else for (f in e) e[f] && (n && (n += " "), n += f);
			return n;
		}
		function clsx() {
			for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
			return n;
		}
		// src/client/views/controls.tsx
		function IconButton(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": props.label,
				title: props.title ?? props.label,
				className: clsx(controls_module_css_default.iconButton, props.size === "md" ? controls_module_css_default.md : controls_module_css_default.sm, props.className),
				onClick: props.onClick,
				disabled: props.disabled,
				children: props.icon
			});
		}
		function ActionButton(props) {
			const variant = props.variant ?? "ghost";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": props["aria-label"],
				title: props.title,
				className: clsx(controls_module_css_default.actionButton, controls_module_css_default[variant], controls_module_css_default[props.size === "sm" ? "sm" : "md"], controls_module_css_default.btnSize, props.className),
				style: {
					height: props.size === "sm" ? 28 : 32,
					padding: "0 9px",
					width: "auto"
				},
				onClick: props.onClick,
				disabled: props.disabled,
				children: props.children
			});
		}
		function Notice(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: clsx(controls_module_css_default.notice, props.kind === "error" && controls_module_css_default.error),
				role: props.kind === "error" ? "alert" : "status",
				children: props.children
			});
		}
		function LoadingIndicator(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: controls_module_css_default.loading,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: props.label ?? "" })
			});
		}
		// src/client/views/session-metrics.ts
		/** The billed input tokens: every bucket that is not output. */
		function inputTokens(usage) {
			return usage.uncachedInputTokens + usage.cacheReadTokens + usage.cacheWriteTokens;
		}
		/** The session's total tokens (input buckets + output). */
		function totalTokens(usage) {
			return inputTokens(usage) + usage.outputTokens;
		}
		/**
		* The node's elapsed working time in ms, or undefined when the host published
		* no timing for it.
		*
		* @param timing - the session's `subagentTiming`.
		* @param now - the clock the caller's render is pinned to.
		*/
		function elapsedMs(timing, now) {
			if (timing === void 0) return void 0;
			const active = timing.active === void 0 ? 0 : Math.max(0, now - timing.active.since);
			const total = timing.settledMs + active;
			return total > 0 ? total : void 0;
		}
		/**
		* Fold the projection snapshot into one metrics row per session.
		*
		* Sessions the snapshot does not carry are simply absent (the page's own poll
		* fills them in), and a session carrying neither key is omitted so the caller's
		* map stays small.
		*
		* @param projections - `SessionListState.projectionsBySession`.
		*/
		function sessionMetrics(projections) {
			const out = {};
			for (const [sessionId, snapshot] of Object.entries(projections ?? {})) {
				const usage = snapshot.values.tokenUsage;
				const timing = snapshot.values.subagentTiming;
				if (usage === void 0 && timing === void 0) continue;
				out[sessionId] = {
					...usage === void 0 ? {} : { usage },
					...timing === void 0 ? {} : { timing }
				};
			}
			return out;
		}
		/**
		* Compact token count the way the main conversation prints usage
		*  (517 / 12.2K / 1.2M — the host's own formatter is not exported).
		*/
		function formatTokens(n) {
			const scaled = (v) => v >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
			if (n < 1e3) return String(n);
			if (n < 1e6) return `${scaled(n / 1e3)}K`;
			return `${scaled(n / 1e6)}M`;
		}
		// src/client/views/subagent-catalog.ts
		/**
		* Fold the snapshot's projection values into per-parent catalog views.
		*
		* An `idle` row has been published but not read yet (the manager seeds rows
		* from the persisted checkpoint before the connection's read lands): it is
		* `loading` when it carries no value at all and `ready` when a value is
		* already there — the same reading upstream's own catalog view uses.
		*
		* @param projections - `SessionListState.projectionsBySession` (optional: a
		*   host without the projection store leaves every catalog empty).
		* @returns one view per session the snapshot knows about.
		*/
		function subagentCatalogs(projections) {
			const views = {};
			for (const [sessionId, snapshot] of Object.entries(projections ?? {})) {
				const entries = snapshot.values.subagentCatalog;
				views[sessionId] = {
					entries: entries ?? [],
					state: snapshot.state === "idle" ? entries === void 0 ? "loading" : "ready" : snapshot.state,
					error: snapshot.error ?? null
				};
			}
			return views;
		}
		/**
		* Whether a child is a KNOWN LEAF: its own catalog finished loading and holds
		* no children. Everything else (a catalog still loading, one that failed, or
		* one this snapshot does not carry yet) keeps its disclosure — the topology
		* then draws the child's own level, whose rows hydrate when the projection
		* lands.
		*
		* @param catalogs - the views of one snapshot ({@link subagentCatalogs}).
		* @param childSessionId - the child row whose own catalog decides.
		*/
		function isKnownLeaf(catalogs, childSessionId) {
			const catalog = catalogs[childSessionId];
			return catalog?.state === "ready" && catalog.entries.length === 0;
		}
		/**
		* One child's live view, or undefined when the batch has not reported it yet
		* (the first poll of a freshly rooted tree).
		*
		* The `subagents.live` route reports EVERY tree child with an explicit
		* `running` flag — the previous "absent means not running" reading cannot
		* survive a route that also reports settled children's summaries.
		*
		* @param live - the batch live map (`session id → live view`).
		* @param childSessionId - the child row being drawn.
		*/
		function childLive(live, childSessionId) {
			return live[childSessionId];
		}
		// src/client/views/subagent-lineage.ts
		/**
		* Side Chat threads ride the subagent origin (main-list hiding + the RPC
		* ownership fence) but they are NOT subagent topology: they carry the
		* durable 'Side: ' label and live as sidebar tabs. Excluding them here
		* keeps the auto-open trigger and the Subagent page counts clean.
		*/
		function isSideThreadSummary(summary) {
			return summary.origin === "subagent" && summary.displayTitle.startsWith("Side: ");
		}
		/**
		* Yield `start`'s uninterrupted subagent-origin chain upward: each summary
		* while it is a subagent with a known parent, then its parent row, and so
		* on. A revisited id ends the walk (cycles fail soft); the row that BREAKS
		* the chain — the first non-subagent ancestor, or a parent id with no row —
		* is deliberately NOT yielded: callers observe it through where the walk
		* stopped (the row after the last yielded one is `byId[last.parentId]`).
		*/
		function* subagentOriginChain(byId, start) {
			const seen = /* @__PURE__ */ new Set();
			let current = start;
			while (current?.origin === "subagent" && current.parentId !== void 0 && !seen.has(current.id)) {
				seen.add(current.id);
				yield current;
				current = byId[current.parentId];
			}
		}
		/**
		* The main agent of the current session's tree: walk the durable parent
		* chain upward until the first non-subagent session. The Subagent page shows
		* THIS root's full topology regardless of how deep the current selection is
		* (a session whose row is still hydrating, or a broken chain, degrades to
		* the session itself).
		*/
		function rootAncestor(byId, sessionId) {
			if (sessionId === void 0) return void 0;
			const start = byId[sessionId];
			if (start === void 0) return sessionId;
			let last;
			for (const node of subagentOriginChain(byId, start)) last = node;
			if (last === void 0) return start.id;
			return byId[last.parentId]?.id ?? sessionId;
		}
		/**
		* Index every subagent descendant under each ancestor it reaches through an
		* uninterrupted subagent-origin chain (same semantics as the official
		* `indexSubagentDescendants`; cycles fail soft).
		*/
		function countSubagentDescendants(byId, sessionId) {
			const totals = {
				count: 0,
				runningCount: 0
			};
			for (const descendant of Object.values(byId)) {
				if (descendant.origin !== "subagent" || isSideThreadSummary(descendant)) continue;
				for (const node of subagentOriginChain(byId, descendant)) if (node.parentId === sessionId) {
					totals.count += 1;
					if (descendant.running === true) totals.runningCount += 1;
					break;
				}
			}
			return totals;
		}
		// src/client/views/frame-batcher.ts
		function createFrameBatcher() {
			let frame = null;
			let task = null;
			const run = () => {
				frame = null;
				const current = task;
				task = null;
				current?.();
			};
			return {
				schedule(next) {
					task = next;
					if (frame === null) frame = requestAnimationFrame(run);
				},
				flushNow() {
					if (frame !== null) {
						cancelAnimationFrame(frame);
						frame = null;
					}
					run();
				},
				dispose() {
					if (frame !== null) {
						cancelAnimationFrame(frame);
						frame = null;
					}
					task = null;
				}
			};
		}
		// src/client/views/activity-icons.tsx
		/** The explicit category map, one family per kind of work. */
		const ACTIVITY_GLYPHS = {
			read: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCodeOutlineRegular, { size }),
			readImage: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconCodeOutlineRegular, { size }),
			search: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconSearchOutlineRegular, { size }),
			write: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconEditOutlineRegular, { size }),
			edit: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconEditOutlineRegular, { size }),
			commands: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlayOutlineRegular, { size }),
			code: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlayOutlineRegular, { size }),
			webSearch: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconGlobeOutlineRegular, { size }),
			webFetch: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconGlobeOutlineRegular, { size }),
			subagents: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconUsersOutlineRegular, { size }),
			plan: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconPlanOutlineRegular, { size }),
			questions: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconQuestionOutlineRegular, { size }),
			tools: (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconEllipsisOutlineRegular, { size })
		};
		/**
		* The glyph of one activity line.
		*
		* @param kind - the newest range's running category, or undefined while
		*   nothing is dispatched (the host's "thinking" wording, which is what the
		*   live line prints in that case).
		*/
		function activityGlyph(kind) {
			if (kind === void 0) return (size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconThinkOutlineRegular, { size });
			return ACTIVITY_GLYPHS[kind] ?? ((size) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconThinkOutlineRegular, { size }));
		}
		// src/client/views/process-labels.ts
		/** The host's `' · '` line separator (`message.turnProcess.separator`). */
		function separator(t) {
			return t("message.turnProcess.separator") ?? " · ";
		}
		/**
		* The live line of one stage: the running category's `…ing` wording plus the
		* running call's detail, or the "thinking" default while nothing is dispatched
		* (exactly the host's `ProcessGroupHeader` label rule).
		*
		* @param summary - the newest stage's summary (absent while the child has none).
		* @param t - host translator (defaults to the `chat` namespace bridge).
		* @returns the line, or undefined when there is nothing to say.
		*/
		function liveActivityLabel(summary, t = chatT) {
			const activity = summary?.running ?? "thinking";
			const preparing = summary?.preparing === true;
			const label = preparing ? t(`message.stepProcess.prepare.${activity === "thinking" ? "tools" : activity}`) : t(`message.stepProcess.${activity}`);
			if (label === void 0) return summary?.runningDetail === void 0 || summary.runningDetail === "" ? void 0 : summary.runningDetail;
			const detail = preparing ? "" : summary?.runningDetail ?? "";
			return detail === "" ? label : `${label}${separator(t)}${detail}`;
		}
		/**
		* The settled range's title: the top three categories' `done.*` wording joined
		* the way the host joins it (two labels share the "已" prefix; more than three
		* append the "等" suffix). Counts are never printed.
		*
		* @param summary - a stage's summary.
		* @param t - host translator (defaults to the `chat` namespace bridge).
		* @returns the title, or undefined when the host wording is unavailable.
		*/
		function doneActivityTitle(summary, t = chatT) {
			const counts = summary?.counts ?? [];
			if (counts.length === 0) return t("message.stepProcess.done.thinking");
			const labels = [];
			for (const { kind } of counts.slice(0, 3)) {
				const label = t(`message.stepProcess.done.${kind}`);
				if (label === void 0) return void 0;
				labels.push(label);
			}
			const first = labels[0];
			if (first === void 0) return void 0;
			const second = labels[1];
			if (second === void 0) return first;
			const continuation = (label) => label.charAt(0).toLowerCase() + label.slice(1);
			if (labels.length === 2) {
				const prefix = t("message.stepProcess.sharedPrefix") ?? "";
				const stripped = prefix !== "" && first.startsWith(prefix) && second.startsWith(prefix) ? second.slice(prefix.length) : second;
				return t("message.stepProcess.joinTwo", {
					first,
					second: continuation(stripped)
				}) ?? `${first}${separator(t)}${continuation(stripped)}`;
			}
			const joined = [first, ...labels.slice(1).map(continuation)].join(t("message.stepProcess.comma") ?? ", ");
			if (counts.length > 3) return t("message.stepProcess.more", { title: joined }) ?? joined;
			return joined;
		}
		// src/client/views/tasks-shared.tsx
		/** Preview cap of one tool-call argument line. */
		const ARGS_PREVIEW = 48;
		/** Preview cap of one text line. */
		const TEXT_PREVIEW = 72;
		/** The host StateDot semantic of a node display state. */
		function nodeDotState(state) {
			switch (state) {
				case "running": return "ongoing";
				case "idle": return "idle";
				case "done": return "done";
				case "error": return "error";
			}
		}
		/** The short state word of a node (the meta line's second token). */
		function stateLabel(state) {
			return t(state === "running" ? "tasksStateRunning" : state === "idle" ? "subagentInactive" : state === "error" ? "tasksStateError" : "tasksStateDone");
		}
		/**
		* The merged activity line of one agent node — the ONE rule both surfaces
		* read (the card's bottom bar and the node detail popover).
		*
		* - a RUNNING node shows the host's own live wording for its newest range
		*   ("正在读取文件 · main.ts"), which is what the main conversation shows for
		*   the same work;
		* - a settled one shows the same summary in its completed form (the host's
		*   `done.*` phrasing) — running wording on a finished node would claim it is
		*   analysing something it already answered;
		* - a node the live channel carries NO summary for answers undefined, and the
		*   callers fall back to the state word. That case must stay distinguishable:
		*   the host's `thinking` wording is what a range with nothing dispatched
		*   reads as, not what "we know nothing about this node" reads as.
		*/
		function activityLine(node) {
			const summary = node.live?.summary;
			if (summary === void 0) return void 0;
			return node.state === "running" ? liveActivityLabel(summary) : doneActivityTitle(summary);
		}
		/** The task status label key. */
		function taskStatusKey(status) {
			switch (status) {
				case "pending": return "teamTaskPending";
				case "in_progress": return "teamTaskInProgress";
				case "completed": return "teamTaskCompleted";
				case "deleted": return "teamTaskDeleted";
			}
		}
		/**
		* Whether a shared task is HELD UP by its blockers.
		*
		* The service's `ready` flag means exactly one thing: "a pending task whose
		* every blocker completed, so it can be CLAIMED". It is therefore false for
		* every task that is not queued — which makes `!ready` the wrong test for
		* "blocked": a claimed task (in_progress) and a finished one both report
		* `ready: false`, and reading the flag alone labelled a task that is actively
		* being worked on as 阻塞 (reproduced on the real board: claiming a task made
		* its Tag flip from 待办 to 阻塞).
		*/
		function taskBlocked(task) {
			return task.status === "pending" && !task.ready;
		}
		/** The status word of a task row: its own status, or 阻塞 when held up. */
		function taskStatusLabel(task) {
			return t(taskBlocked(task) ? "teamTaskBlocked" : taskStatusKey(task.status));
		}
		/** First `limit` characters with an ellipsis when truncated. */
		function preview(text, limit = ARGS_PREVIEW) {
			return text.length > limit ? `${text.slice(0, limit)}…` : text;
		}
		/** Collapse whitespace for single-line previews. */
		function flatten(text) {
			return text.replace(/\s+/g, " ").trim();
		}
		/** The host icon of one agent node (the lead and plain children share one). */
		function AgentGlyph(props) {
			const size = props.size ?? 11;
			if (props.node.team?.role === "teammate") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconUserOutlineRegular, { size });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconAgentPresetOutlineRegular, { size });
		}
		/** The workflow-run glyph. */
		function WorkflowGlyph(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconBranchOutlineRegular, { size: props.size ?? 11 });
		}
		/** The fold aggregate glyph. */
		function FoldGlyph(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChecklistOutlineRegular, { size: props.size ?? 11 });
		}
		/**
		* The mode word of one catalog row, or undefined when it names no mode. DSH
		* 0.1.7 added `unknown` (a child the host's catalog fold kept without a
		* readable descriptor): it claims NEITHER mode, so the segment is omitted
		* rather than mislabelled.
		*/
		function modeLabel(mode) {
			switch (mode) {
				case "one-shot": return t("subagentModeOneShot");
				case "continuable": return t("subagentModeContinuable");
				case "unknown":
				case void 0: return;
			}
		}
		/**
		* The mono meta line of an agent card — at most two short tokens:
		* - the topology root: 主代理 · 状态
		* - any other agent: 模式 · 状态 (a teammate without a catalog mode falls back
		*   to its team role, the one durable identity the roster still carries — the
		*   `agentTeam` projection has no model field to print, see team-projection.ts)
		*/
		function agentMeta(node) {
			const state = stateLabel(node.state);
			if (node.parentId === void 0) return `${t("subagentMainAgent")} · ${state}`;
			const mode = modeLabel(node.mode);
			if (mode !== void 0) return `${mode} · ${state}`;
			const fallback = node.team === void 0 ? void 0 : teamRoleLabel(node.team);
			return fallback === void 0 ? state : `${fallback} · ${state}`;
		}
		/** The short card label and full route of the recorded model. */
		function agentModelLabels(node) {
			if (node.model === void 0) return void 0;
			const { provider, model, reasoningEffort } = node.model;
			const label = reasoningEffort === void 0 ? model : `${model} (${reasoningEffort})`;
			return {
				label,
				route: `${provider}/${label}`
			};
		}
		/** Include the full model route in the node's accessible name. */
		function agentAccessibleLabel(node) {
			const identity = `${node.label} ${agentMeta(node)}`;
			const model = agentModelLabels(node);
			return model === void 0 ? identity : `${identity} · ${t("tasksNodeModel")} ${model.route}`;
		}
		/**
		* The identity CHIP of an agent card: the word that rides BESIDE the kind badge
		* (一次性 / 可持续), or the one team state the badge cannot express (准备中 /
		* 出错).
		*
		* It is a chip and not a line of its own because the mode is the same word on
		* every card of its kind: as a mono meta line it cost a 16px row to repeat
		* itself, and the reader's report was exactly "模型一次性的子代理一直显示一次性".
		* A plain teammate answers undefined — the badge already reads 成员 — and the
		* root answers undefined too (its badge reads 主代理).
		*
		* The state stays out of it: the card's bottom bar carries it (its dot, and its
		* word whenever no activity line takes that place), and the accessible name
		* keeps {@link agentMeta} with the state included, because a screen reader
		* never sees the bar's dot.
		*/
		function agentChip(node) {
			if (node.parentId === void 0) return void 0;
			const mode = modeLabel(node.mode);
			if (mode !== void 0) return mode;
		}
		/** The roster row's own identity word (the fallback for a modelless teammate). */
		function teamRoleLabel(team) {
			if (team.role === "lead") return void 0;
			return t("tasksKindTeammate");
		}
		/** The mono meta line of a workflow run card: status · member tally. */
		function workflowMeta(node) {
			const { run } = node;
			let done = 0;
			let total = 0;
			for (const phase of run.phases) for (const member of phase.members) {
				total += 1;
				if (member.outcome !== void 0) done += 1;
			}
			return `${t(workflowStatusKey(run.status))} · ${t("workflowMembers", {
				done,
				total
			})}`;
		}
		/** The workflow run status label key. */
		function workflowStatusKey(status) {
			switch (status) {
				case "running": return "workflowRunning";
				case "completed": return "workflowCompleted";
				case "cancelled": return "workflowCancelled";
				case "failed": return "workflowFailed";
			}
		}
		/** The task a node surfaces first: in-progress, else pending, else the last. */
		function primaryTask(tasks) {
			return tasks.find((task) => task.status === "in_progress") ?? tasks.find((task) => task.status === "pending") ?? tasks[tasks.length - 1];
		}
		/**
		* The node's shared-task line: an icon, the primary task's subject, its
		* status word, and a `+N` tail when the agent owns more. Renders nothing
		* without tasks, so non-team nodes keep the three-line shape.
		*/
		function TaskLine(props) {
			const tasks = props.tasks ?? [];
			const primary = primaryTask(tasks);
			if (primary === void 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				role: "button",
				tabIndex: 0,
				className: task_card_module_css_default.taskLine,
				title: tasks.map((task) => `${task.subject}（${taskStatusLabel(task)}）`).join("\n"),
				onClick: (event) => {
					event.stopPropagation();
					props.onOpenTask(primary.id, event.currentTarget);
				},
				onKeyDown: (event) => {
					if (event.key !== "Enter" && event.key !== " ") return;
					event.preventDefault();
					event.stopPropagation();
					props.onOpenTask(primary.id, event.currentTarget);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.taskGlyph,
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChecklistOutlineRegular, { size: 9 })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.taskSubject,
						children: primary.subject
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.taskState,
						children: taskStatusLabel(primary)
					}),
					tasks.length > 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.taskMore,
						children: `+${tasks.length - 1}`
					})
				]
			});
		}
		/**
		* The live activity row of a RUNNING agent: the merged process summary the
		* main conversation would show for the child's newest range (category wording
		* + the running call's detail), plus the flattened last text line underneath.
		* A running node with neither reads as thinking.
		*
		* The glyph follows the summary's own CATEGORY (the host's `ProcessActivity`),
		* so "正在读取文件" is prefixed by the read family and "正在运行命令" by the
		* command one — one fixed glyph made every row claim to be a shell command.
		*/
		function LiveLine(props) {
			const { live } = props;
			const activity = liveActivityLabel(live?.summary);
			if (activity === void 0 && live?.text === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: task_card_module_css_default.nodeMeta,
				children: t("subagentThinking")
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [activity !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: task_card_module_css_default.live,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: task_card_module_css_default.liveGlyph,
					"aria-hidden": "true",
					children: activityGlyph(live?.summary?.running)(9)
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: task_card_module_css_default.liveTool,
					title: activity,
					children: activity
				})]
			}), live?.text !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: task_card_module_css_default.liveText,
				children: preview(flatten(live.text), TEXT_PREVIEW)
			})] });
		}
		/**
		* The fold aggregate's name line: two label previews, plus `+N` when the group
		* holds more.
		*
		* A roster aggregate can swallow dozens of members, and the card has one line
		* for them. Naming two and saying how many are left over is what keeps that
		* line honest at any size — the exact `+N` the team task line already uses,
		* not a second convention. The group's total is also on the badge, so `+N` is
		* a tail, never the only count.
		*
		* @param previews - member labels, in page order (see {@link TasksFoldNode.previews}).
		* @param count - how many members the group holds in total.
		*/
		function foldPreviews(previews, count) {
			const tail = count > previews.length ? ` +${count - previews.length}` : "";
			return `${previews.join(" / ")}${tail}`;
		}
		/**
		* The fold aggregate's failures, as its own line: `出错 N`, or undefined when
		* the group has none. The `done` row's bottom bar prints exactly this and
		* nothing else, because the badge above it already carries the count
		* (`✓ N 已完成`) — the same number twice on a 190px card was one of them
		* saying it again.
		*/
		function foldErrorTally(node) {
			return node.errorCount > 0 ? `${t("tasksStateError")} ${node.errorCount}` : void 0;
		}
		/**
		* The fold aggregate's full tally (its accessible name and tooltip).
		*
		* The two groups read differently on purpose. The `done` row counts its
		* finished members and calls out failures beside them (`✓ 4 已完成 · 出错 1`
		* — a row of nothing but failures is `出错 N`), because "✓ N 已完成" alone
		* would quietly include them. The `idle` row says what the members are doing
		* now: nothing (`N 待命`), which is why they were swept away.
		*
		* The VISIBLE surfaces split this differently: the graph card's badge carries
		* the count and its bar carries {@link foldErrorTally}, so the tally's count
		* half is printed once. This full string stays the accessible name — a screen
		* reader never sees the badge.
		*/
		function foldTally(node) {
			if (node.foldKind === "idle") return t("tasksFoldIdle", { count: node.count });
			const parts = [];
			if (node.doneCount > 0) parts.push(t("tasksFoldCompleted", { count: node.doneCount }));
			const errors = foldErrorTally(node);
			if (errors !== void 0) parts.push(errors);
			return parts.join(" · ");
		}
		// src/client/views/tasks-card.tsx
		/**
		* The kind badge's word: the SAME vocabulary the rest of the page uses (the
		* header already calls the root "主代理"), so no sixth word is invented for it.
		*
		* The two aggregates say different things, because they hold different work:
		* `done` keeps "✓ N 已完成" (finished and failed rows alike) while `idle`
		* counts its waiting members. One mixed row could only have hedged
		* ("✓ 2 已完成 · 3 待命"), which is exactly what splitting them removed.
		*
		* The badge is where an aggregate's COUNT lives, so it interpolates the real
		* number: the idle branch used to print the literal copy 'N 个待命', which
		* read as an unfilled placeholder on every idle aggregate.
		* @param kind - card kind.
		* @param count - folded member count (the fold aggregate's badge only).
		* @param foldKind - which aggregate (`done` unless stated).
		*/
		function cardKindLabel(kind, count = 0, foldKind = "done") {
			switch (kind) {
				case "main": return t("subagentMainAgent");
				case "subagent": return t("tasksKindSubagent");
				case "teammate": return t("tasksKindTeammate");
				case "workflow": return t("tasksKindWorkflow");
				case "fold": return foldKind === "idle" ? t("tasksFoldIdleGroup", { count }) : t("tasksFoldCompleted", { count });
			}
		}
		/**
		* The depth class of a node's group colour (levels past 3 share the last one).
		* Typed `string | undefined` because the CSS-module map is an open record: a
		* typo'd class name would otherwise pass `tsc` as a `string`.
		*/
		function depthClass(depth) {
			if (depth <= 0) return task_card_module_css_default.depth0;
			if (depth === 1) return task_card_module_css_default.depth1;
			if (depth === 2) return task_card_module_css_default.depth2;
			return task_card_module_css_default.depth3;
		}
		/** The phase class of a workflow member's badge (phases past 3 share the last one). */
		function phaseClass(index) {
			if (index <= 0) return task_card_module_css_default.phase0;
			if (index === 1) return task_card_module_css_default.phase1;
			if (index === 2) return task_card_module_css_default.phase2;
			return task_card_module_css_default.phase3;
		}
		/** The top segment: the node's identity. */
		function CardTop(props) {
			const { kind, count, foldKind, depth, phase, chip, text } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: clsx(task_card_module_css_default.cardTop, depthClass(depth)),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: task_card_module_css_default.cardBadges,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: task_card_module_css_default.kindBadge,
								"data-card-kind": kind,
								children: cardKindLabel(kind, count ?? 0, foldKind ?? "done")
							}),
							phase !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: clsx(task_card_module_css_default.phaseBadge, phaseClass(phase.index)),
								title: phase.title ?? t("workflowPhaseUnnamed"),
								children: phase.title ?? t("workflowPhaseUnnamed")
							}),
							chip !== void 0 && chip !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: task_card_module_css_default.kindChip,
								children: chip
							}),
							props.badges
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: clsx(task_card_module_css_default.cardName, props.extraClass),
						title: props.name,
						children: props.name
					}),
					props.meta !== void 0 && props.meta !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.cardMeta,
						title: props.meta,
						children: props.meta
					}),
					props.model !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: clsx(task_card_module_css_default.cardMeta, task_card_module_css_default.modelText),
						title: props.model.route,
						"data-model": true,
						children: props.model.label
					}),
					text !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.cardText,
						style: { WebkitLineClamp: text.lines },
						title: text.value,
						children: text.value
					}),
					props.children
				]
			});
		}
		/** The bottom bar: the node's activity (or its state word), dot and chevron. */
		function CardBar(props) {
			const { state, activity, running } = props;
			const line = activity === void 0 || activity === "" ? void 0 : activity;
			/**
			* Which states still print their word. The activity line REPLACES it for
			* work that the line already describes — a running node's own native status
			* and a settled node's completed summary. `idle` and `error` keep the word:
			* a teammate between turns and a failed node both read as "finished
			* something" from their summary alone, which is exactly the misreading the
			* two states must not allow.
			*/
			const showStateWord = props.stateWord !== false && (line === void 0 || state === "idle" || state === "error");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: task_card_module_css_default.cardBar,
				"data-card-bar": state,
				"data-running": running === true ? "true" : void 0,
				children: props.children ?? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
						state: nodeDotState(state),
						size: 6,
						className: task_card_module_css_default.barDot
					}),
					showStateWord && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.barState,
						children: stateLabel(state)
					}),
					line !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: task_card_module_css_default.barActivity,
						title: line,
						children: line
					}),
					props.onFold !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
						size: "sm",
						className: task_card_module_css_default.barFold,
						label: props.foldLabel ?? t("tasksFoldOne"),
						icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronUpOutlineRegular, { size: 12 }),
						onClick: (event) => {
							event.stopPropagation();
							props.onFold?.(event);
						}
					})
				] })
			});
		}
		// src/client/views/tasks-model.ts
		/** Human label of one catalog child (the classic rule). */
		function childLabel(entry, summary) {
			return entry.label ?? summary?.displayTitle ?? entry.id;
		}
		/** Manual folds preserve the existing per-node running/current guards. */
		function nodeFoldable(node, currentSessionId) {
			return !node.current && node.id !== currentSessionId && node.state !== "running";
		}
		/** Count one future fold group's members by display state. */
		function tally(folded) {
			const counts = {
				done: 0,
				idle: 0,
				error: 0
			};
			for (const node of folded) if (node.state === "done") counts.done += 1;
			else if (node.state === "idle") counts.idle += 1;
			else if (node.state === "error") counts.error += 1;
			return counts;
		}
		/**
		* The id of one fold GROUP (the aggregate card a set of folded members
		* collapses into). Derived from the parent and the group kind only, so the id
		* is stable while membership changes underneath it — the page keys the
		* reader's per-group expansions by exactly this string.
		*
		* @param foldKind - which group (`done` = finished/failed, `idle` = waiting).
		* @param parentId - the parent whose children were folded.
		*/
		function foldGroupId(foldKind, parentId) {
			return foldKind === "idle" ? `fold:${parentId}:idle` : `fold:${parentId}`;
		}
		/**
		* Build one aggregate row for the given group of children.
		*
		* `foldKind` decides which members the row owns: the `done` group takes the
		* finished and failed ones, the `idle` group the waiting members. The caller
		* passes only its own members, so the counts and previews come straight off
		* that list.
		*
		* @param foldKind - which group this row is.
		* @param parentId - the row's parent (its tree position).
		* @param depth - the row's tree depth.
		* @param members - the children this group swallowed, in page order.
		*/
		function foldNode(foldKind, parentId, depth, members) {
			const counts = tally(members);
			return {
				kind: "fold",
				foldKind,
				id: foldGroupId(foldKind, parentId),
				parentId,
				depth,
				count: members.length,
				doneCount: counts.done,
				idleCount: counts.idle,
				errorCount: counts.error,
				memberIds: members.map((member) => member.id),
				previews: members.slice(0, 2).map((member) => member.label)
			};
		}
		/**
		* Map a team member's derived status onto the node display state. The status
		* already folds in the session's own run bit (./team-projection.ts), so this
		* is a vocabulary translation and nothing more.
		*/
		function teamState(status) {
			return status === "running" ? "running" : "idle";
		}
		/** The workflow member's display state from its outcome (undefined = live). */
		function memberOutcomeState(outcome) {
			switch (outcome) {
				case void 0: return "running";
				case "completed": return "done";
				case "cancelled": return "done";
				case "failed": return "error";
			}
		}
		/**
		* Build the ordered (pre-order) node list of the Tasks page. The result is
		* stable for a stable input set: catalog order is preserved, runs follow
		* their origin's agent children in startedSeq order, and each fold node
		* trails its parent's remaining children.
		*/
		function buildTasksModel(input) {
			const { byId, catalogs, rootId, currentSessionId, live, runs, teamMembers, folded, foldedIds } = input;
			const expandedGroups = input.expandedGroups;
			const sessionDetails = (id) => {
				const selection = input.projections?.[id]?.values.modelSelection;
				const model = selection?.lastUsed ?? selection?.next;
				const metrics = input.metrics?.[id];
				return {
					...model == null ? {} : { model },
					...metrics === void 0 ? {} : { metrics }
				};
			};
			const teamTasks = input.teamTasks ?? [];
			const teamById = new Map(teamMembers.map((member) => [member.id, member]));
			/** Owner display name → node id (the board assigns by member name). */
			const nodeByOwner = /* @__PURE__ */ new Map();
			for (const member of teamMembers) nodeByOwner.set(member.name, member.id);
			nodeByOwner.set("", rootId);
			const tasksByNode = /* @__PURE__ */ new Map();
			for (const task of teamTasks) {
				if (task.status === "deleted" || task.ownerName === void 0) continue;
				const nodeId = nodeByOwner.get(task.ownerName);
				if (nodeId === void 0) continue;
				const list = tasksByNode.get(nodeId);
				const entry = {
					id: task.id,
					subject: task.subject,
					status: task.status,
					ready: task.ready
				};
				if (list === void 0) tasksByNode.set(nodeId, [entry]);
				else list.push(entry);
			}
			const runsByOrigin = /* @__PURE__ */ new Map();
			for (const run of runs) {
				const list = runsByOrigin.get(run.originSessionId);
				if (list === void 0) runsByOrigin.set(run.originSessionId, [run]);
				else list.push(run);
			}
			const teamOf = (id) => {
				const member = teamById.get(id);
				return member === void 0 ? void 0 : {
					role: member.role,
					name: member.name,
					status: member.status
				};
			};
			const out = [];
			const seen = /* @__PURE__ */ new Set([rootId]);
			/**
			* Every session id the catalogs know about, anywhere in the tree. A
			* workflow member whose `childId` is listed under a DIFFERENT parent (or
			* whose catalog row is missing from the run's origin) must NOT be
			* synthesized into a second node with the same id: duplicate ids collide in
			* React keys and in the edge map. Known ids keep their single real node;
			* unknown ones are synthesized below.
			*/
			const knownAgentIds = /* @__PURE__ */ new Set();
			for (const catalog of Object.values(catalogs)) {
				if (catalog?.state !== "ready") continue;
				for (const entry of catalog.entries) knownAgentIds.add(entry.id);
			}
			/**
			* The agent children of one parent, in catalog order (side threads
			*  excluded), with workflow runs appended in start order.
			*/
			const buildChildren = (parentId, depth) => {
				const catalog = catalogs[parentId];
				const entries = catalog?.state === "ready" ? catalog.entries : [];
				const agentChildren = [];
				for (const entry of entries) {
					if (seen.has(entry.id)) continue;
					const summary = byId[entry.id];
					if (summary !== void 0 && isSideThreadSummary(summary)) continue;
					if (entry.label?.startsWith("Side: ") ?? false) continue;
					seen.add(entry.id);
					const team = teamOf(entry.id);
					const view = childLive(live, entry.id);
					const activity = summary?.running ?? view?.running === true ? "running" : "inactive";
					const state = activity === "running" ? "running" : team !== void 0 ? teamState(team.status) : "done";
					agentChildren.push({
						kind: "agent",
						id: entry.id,
						parentId,
						depth: depth + 1,
						label: childLabel(entry, summary),
						...summary?.displayTitle !== void 0 && summary.displayTitle !== entry.label ? { title: summary.displayTitle } : {},
						mode: entry.mode,
						state,
						activity,
						current: entry.id === currentSessionId,
						...view !== void 0 ? { live: view } : {},
						...sessionDetails(entry.id),
						...team !== void 0 ? { team } : {},
						...tasksByNode.get(entry.id) !== void 0 ? { tasks: tasksByNode.get(entry.id) } : {},
						hasChildren: !isKnownLeaf(catalogs, entry.id),
						childAddress: {
							parentSessionId: parentId,
							childSessionId: entry.id,
							mode: entry.mode
						}
					});
				}
				const agentChildrenById = new Map(agentChildren.map((node) => [node.id, node]));
				const runNodes = [];
				const memberNodes = [];
				for (const run of runsByOrigin.get(parentId) ?? []) {
					const runNode = {
						kind: "workflow",
						id: `run:${run.runId}`,
						parentId,
						depth: depth + 1,
						run
					};
					if (seen.has(runNode.id)) continue;
					seen.add(runNode.id);
					runNodes.push(runNode);
					const members = [];
					for (const [phaseIndex, phase] of run.phases.entries()) for (const member of phase.members) {
						const existing = member.childId !== "" ? agentChildrenById.get(member.childId) : void 0;
						const phaseRef = {
							key: `${run.runId}:${phaseIndex}`,
							index: phaseIndex,
							...phase.title === void 0 ? {} : { title: phase.title }
						};
						if (existing !== void 0 && existing.phase === void 0) {
							existing.parentId = runNode.id;
							existing.depth = runNode.depth + 1;
							existing.phase = phaseRef;
							if (tasksByNode.get(existing.id) !== void 0) existing.tasks = tasksByNode.get(existing.id);
							members.push(existing);
						} else if (member.childId !== "" && (knownAgentIds.has(member.childId) || seen.has(member.childId))) {} else {
							const childKnown = member.childId !== "";
							const id = childKnown ? member.childId : `wfmember:${run.runId}:${member.seq}`;
							if (seen.has(id)) continue;
							seen.add(id);
							const team = teamOf(id);
							const view = childLive(live, id);
							const state = byId[id]?.running ?? view?.running === true ? "running" : team !== void 0 ? teamState(team.status) : memberOutcomeState(member.outcome);
							members.push({
								kind: "agent",
								id,
								parentId: runNode.id,
								depth: runNode.depth + 1,
								phase: phaseRef,
								label: member.label,
								state,
								activity: state === "running" ? "running" : "inactive",
								...team !== void 0 ? { team } : {},
								...view !== void 0 ? { live: view } : {},
								...childKnown && catalogs[id] !== void 0 ? { hasChildren: !isKnownLeaf(catalogs, id) } : {},
								current: member.childId !== "" && member.childId === currentSessionId,
								synthesized: true,
								...childKnown ? sessionDetails(id) : {},
								...childKnown && tasksByNode.get(member.childId) !== void 0 ? { tasks: tasksByNode.get(member.childId) } : {},
								...childKnown ? { childAddress: {
									parentSessionId: parentId,
									childSessionId: member.childId,
									mode: "one-shot"
								} } : {}
							});
						}
					}
					memberNodes.push(members);
				}
				const children = [...agentChildren.filter((child) => child.parentId === parentId)];
				for (let index = 0; index < runNodes.length; index += 1) {
					const runNode = runNodes[index];
					if (runNode === void 0) continue;
					children.push(runNode, ...memberNodes[index] ?? []);
				}
				return children;
			};
			const rootSummary = byId[rootId];
			const rootTeam = teamOf(rootId);
			const rootLive = childLive(live, rootId);
			out.push({
				kind: "agent",
				id: rootId,
				depth: 0,
				label: rootSummary?.displayTitle !== void 0 && rootSummary.displayTitle !== "" ? rootSummary.displayTitle : rootId,
				state: rootSummary?.running === true ? "running" : "done",
				activity: rootSummary?.running === true ? "running" : "inactive",
				current: rootId === currentSessionId,
				...rootLive !== void 0 ? { live: rootLive } : {},
				...sessionDetails(rootId),
				...rootTeam !== void 0 ? { team: rootTeam } : {},
				...tasksByNode.get(rootId) !== void 0 ? { tasks: tasksByNode.get(rootId) } : {}
			});
			const pending = buildChildren(rootId, 0).reverse();
			while (pending.length > 0) {
				const node = pending.pop();
				out.push(node);
				if (node.kind === "workflow") continue;
				const children = buildChildren(node.id, node.depth);
				for (let index = children.length - 1; index >= 0; index -= 1) pending.push(children[index]);
			}
			const childrenById = /* @__PURE__ */ new Map();
			for (const node of out) {
				if (node.parentId === void 0) continue;
				const children = childrenById.get(node.parentId);
				if (children === void 0) childrenById.set(node.parentId, [node]);
				else children.push(node);
			}
			const settled = /* @__PURE__ */ new Map();
			const subtreeEnd = /* @__PURE__ */ new Map();
			const indexById = new Map(out.map((node, index) => [node.id, index]));
			for (let index = out.length - 1; index >= 0; index -= 1) {
				const node = out[index];
				const children = childrenById.get(node.id) ?? [];
				const known = node.kind === "workflow" || catalogs[node.id]?.state === "ready" || node.synthesized === true && node.childAddress === void 0 && catalogs[node.id] === void 0;
				const ownSettled = node.kind === "workflow" ? node.run.status !== "running" : nodeFoldable(node, currentSessionId) && node.state !== "idle" && known;
				settled.set(node.id, ownSettled && expandedGroups?.has(foldGroupId("done", node.id)) !== true && expandedGroups?.has(foldGroupId("idle", node.id)) !== true && children.every((child) => settled.get(child.id) === true));
				const last = children.at(-1);
				subtreeEnd.set(node.id, last === void 0 ? index + 1 : subtreeEnd.get(last.id));
			}
			const projectChildren = (parent) => {
				const visible = [];
				const children = childrenById.get(parent.id) ?? [];
				const idleCount = children.filter((child) => child.kind === "agent" && child.state === "idle" && child.team !== void 0).length;
				const foldIdle = parent.kind === "workflow" || idleCount >= 3;
				const groups = {
					done: [],
					idle: []
				};
				const workflows = [];
				for (const child of children) {
					if (child.kind === "workflow") {
						workflows.push(child);
						continue;
					}
					const group = child.state === "idle" ? "idle" : "done";
					const branch = (childrenById.get(child.id) ?? []).length > 0 || child.hasChildren === true;
					const idleSafe = child.state === "idle" && !branch && nodeFoldable(child, currentSessionId) && (catalogs[child.id]?.state === "ready" || child.synthesized === true && child.childAddress === void 0 && catalogs[child.id] === void 0);
					const auto = folded && (group === "idle" ? input.autoFoldIdle !== false && foldIdle && idleSafe : settled.get(child.id) === true && (branch ? input.autoFoldBranches !== false : input.autoFoldSettled !== false) && (child.team === void 0 || foldIdle));
					const manual = foldedIds?.has(child.id) === true && nodeFoldable(child, currentSessionId);
					const expanded = expandedGroups?.has(foldGroupId(group, parent.id)) === true;
					if (manual || auto && !expanded) {
						const start = indexById.get(child.id);
						const end = subtreeEnd.get(child.id);
						for (let index = start; index < end; index += 1) {
							const hidden = out[index];
							if (hidden.kind === "agent") groups[group].push(hidden);
						}
					} else visible.push(child);
				}
				for (const group of ["done", "idle"]) if (groups[group].length > 0) visible.push(foldNode(group, parent.id, parent.depth + 1, groups[group]));
				visible.push(...workflows);
				return visible;
			};
			const projected = [];
			const pendingProjection = [out[0]];
			while (pendingProjection.length > 0) {
				const node = pendingProjection.pop();
				projected.push(node);
				if (node.kind === "fold") continue;
				const children = projectChildren(node);
				for (let index = children.length - 1; index >= 0; index -= 1) pendingProjection.push(children[index]);
			}
			return projected;
		}
		/** Derive the edge list of a built model (pre-order preserved). */
		function tasksEdges(nodes) {
			const byNodeId = new Map(nodes.map((node) => [node.id, node]));
			const edges = [];
			for (const node of nodes) {
				if (node.parentId === void 0 || !byNodeId.has(node.parentId)) continue;
				const parent = byNodeId.get(node.parentId);
				const kind = node.kind === "workflow" || parent?.kind === "workflow" ? "workflow" : node.kind === "agent" && node.team?.role === "teammate" ? "team" : "agent";
				edges.push({
					from: node.parentId,
					to: node.id,
					kind
				});
			}
			return edges;
		}
		/** One line of the card's text tail — `.cardText`'s 10px/1.3 box. */
		const NODE_TEXT_LINE_H = 13;
		/** The text tail's lead above the first line (`margin-top` in `.cardText`). */
		const NODE_TEXT_LEAD_H = 2;
		/**
		* The readability floor the fit honours: the canvas may shrink to this scale
		* before the layout starts wrapping (TasksGraph's fit and {@link bandColsFor}'s
		* column budget must agree, so the constant lives here, next to the geometry).
		*/
		const GRAPH_FIT_MIN_SCALE = .78;
		/**
		* The row pitch one model actually needs: the tallest card it draws plus the
		* gutter. Card heights differ by kind and by content (a run keeps its meta line;
		* an agent may add a task row and up to {@link NODE_TEXT_MAX_LINES} lines of text
		* tail), so the pitch is measured from the model instead of hard-picked — a card
		* taller than the pitch would overlap the row below it and its phase frame.
		*
		* @param nodes - the model's node list.
		*/
		function rowStrideFor(nodes) {
			let tallest = 91;
			for (const node of nodes) tallest = Math.max(tallest, nodeHeight(node));
			return tallest + 53;
		}
		/**
		* The display height of one node: the base card, plus the text-tail lines a
		* running/settled child renders under its name, plus the shared-task row a team
		* member renders. The merged activity lives in the state bar every card draws,
		* so it costs no height.
		*
		* The tail's reservation is computed from the TEXT, not fixed at the maximum:
		* a card that reserved three lines to show one would wear a 26px hole above its
		* bar (the reader's own "空荡荡" report, in a different place), so the estimate
		* is deliberately conservative — it floors the wrapped line count, which means
		* a long tail is clamped one line short rather than overflowing the box.
		*/
		function nodeHeight(node) {
			if (node.kind !== "agent") return 107;
			const base = node.model === void 0 ? 91 : 107;
			const lines = textTailLines(node.live?.text);
			return base + (lines * NODE_TEXT_LINE_H + (lines === 0 ? 0 : NODE_TEXT_LEAD_H)) + ((node.tasks?.length ?? 0) > 0 ? 18 : 0);
		}
		/**
		* How many lines a card's text tail takes, 0 when the node has none.
		*
		* An ESTIMATE by character width, because the layout runs before the browser
		* wraps anything: CJK reads at the font's full size and latin at a bit over
		* half of it, over the card's inner width. Floored on purpose (see
		* {@link nodeHeight}), and capped at {@link NODE_TEXT_MAX_LINES}.
		*
		* @param text - the child's newest assistant text (flattened by the caller).
		* @param cardWidth - the card's outer width (defaults to the graph's).
		*/
		function textTailLines(text, cardWidth = 190) {
			if (text === void 0 || text === "") return 0;
			const usable = Math.max(40, cardWidth - 18);
			let units = 0;
			for (const char of text) units += /[\u3000-\u9FFF\uFF00-\uFFEF]/.test(char) ? 10 : 5.5;
			const lines = Math.ceil(units * .9 / usable);
			return Math.max(1, Math.min(3, lines));
		}
		/**
		* Chunk one sibling band into rows of at most `cols` children. Counting (not
		* width-packing) keeps the graph SHAPE: a level stays a row of siblings, and
		* a nested subtree never forces its aunts into a ladder of one-child rows.
		* Wide subtrees are handled by the fit scale instead.
		*/
		function bands(children, cols) {
			if (children.length <= cols) return [children.slice()];
			const out = [];
			for (let index = 0; index < children.length; index += cols) out.push(children.slice(index, index + cols));
			return out;
		}
		/**
		* Lay out the model top-down, wrapping wide sibling bands.
		* @param nodes - the model's pre-order node list (roots = parentless rows).
		* @param options - see {@link LayoutOptions}.
		*/
		function layoutTasksGraph(nodes, options = {}) {
			const cols = Math.max(1, options.maxBandCols ?? 4);
			const stride = rowStrideFor(nodes);
			const nodeById = new Map(nodes.map((node) => [node.id, node]));
			const roots = nodes.filter((node) => node.parentId === void 0 || !nodeById.has(node.parentId));
			const childrenOf = /* @__PURE__ */ new Map();
			for (const edge of tasksEdges(nodes)) {
				const child = nodeById.get(edge.to);
				if (child === void 0) continue;
				const list = childrenOf.get(edge.from);
				if (list === void 0) childrenOf.set(edge.from, [child]);
				else list.push(child);
			}
			const order = [];
			const pending = roots.slice();
			while (pending.length > 0) {
				const node = pending.pop();
				order.push(node);
				for (const child of childrenOf.get(node.id) ?? []) pending.push(child);
			}
			const subtrees = /* @__PURE__ */ new Map();
			for (let index = order.length - 1; index >= 0; index -= 1) {
				const node = order[index];
				let width = 190;
				let rows = 1;
				const children = childrenOf.get(node.id) ?? [];
				for (const band of bands(children, cols)) {
					let bandWidth = 28 * (band.length - 1);
					let bandRows = 0;
					for (const child of band) {
						const subtree = subtrees.get(child.id);
						bandWidth += subtree.width;
						bandRows = Math.max(bandRows, subtree.rows);
					}
					width = Math.max(width, bandWidth);
					rows += bandRows;
				}
				subtrees.set(node.id, {
					width,
					rows
				});
			}
			const boxes = /* @__PURE__ */ new Map();
			const placements = [];
			let offset = 16;
			for (const root of roots) {
				const width = subtrees.get(root.id).width;
				placements.push({
					node: root,
					centerX: offset + width / 2,
					row: 0
				});
				offset += width + 28;
			}
			placements.reverse();
			let width = 222;
			let height = 123;
			while (placements.length > 0) {
				const { node, centerX, row } = placements.pop();
				const box = {
					id: node.id,
					x: Math.round(centerX - 95),
					y: 16 + row * stride,
					w: 190,
					h: nodeHeight(node)
				};
				boxes.set(node.id, box);
				width = Math.max(width, box.x + box.w + 16);
				height = Math.max(height, box.y + box.h + 16);
				const children = childrenOf.get(node.id) ?? [];
				const next = [];
				let bandRow = row + 1;
				for (const band of bands(children, cols)) {
					let bandWidth = 28 * (band.length - 1);
					let bandRows = 0;
					for (const child of band) {
						const subtree = subtrees.get(child.id);
						bandWidth += subtree.width;
						bandRows = Math.max(bandRows, subtree.rows);
					}
					let cursor = centerX - bandWidth / 2;
					for (const child of band) {
						const childWidth = subtrees.get(child.id).width;
						next.push({
							node: child,
							centerX: cursor + childWidth / 2,
							row: bandRow
						});
						cursor += childWidth + 28;
					}
					bandRow += bandRows;
				}
				for (let index = next.length - 1; index >= 0; index -= 1) placements.push(next[index]);
			}
			return {
				boxes,
				width,
				height
			};
		}
		/**
		* How many sibling columns fit the given container width at ~1:1 scale. The
		* canvas keeps its readability floor instead of shrinking: at 360px two cards
		* per row, at 720px four.
		*/
		function bandColsFor(containerWidth, minScale = GRAPH_FIT_MIN_SCALE) {
			const usable = (containerWidth <= 0 ? 360 : containerWidth) / minScale - 32;
			const cols = Math.floor((usable + 28) / 218);
			return Math.min(4, Math.max(1, cols));
		}
		/**
		* The layout for one container width: the WIDEST sibling arrangement whose
		* canvas still fits `containerWidth / minScale` — i.e. the least-tall layout
		* the reader can see without zooming below the readability floor. Wrapping
		* more than needed turns the graph into a ladder; wrapping too little forces
		* an unreadable scale, so the loop tries the widest first and narrows.
		*
		* @param nodes - the model's node list.
		* @param containerWidth - the canvas viewport width in px.
		* @param minScale - the readability floor the fit honours (default 0.78).
		*/
		function layoutTasksGraphForWidth(nodes, containerWidth, minScale = .78) {
			const budget = containerWidth <= 0 ? Number.POSITIVE_INFINITY : (containerWidth - 24) / minScale;
			const widest = bandColsFor(containerWidth <= 0 ? 360 : containerWidth);
			const layouts = /* @__PURE__ */ new Map();
			const layoutFor = (cols) => {
				let layout = layouts.get(cols);
				if (layout === void 0) {
					layout = layoutTasksGraph(nodes, { maxBandCols: cols });
					layouts.set(cols, layout);
				}
				return layout;
			};
			for (let cols = widest; cols >= 2; cols -= 1) {
				const layout = layoutFor(cols);
				if (layout.width <= budget) return layout;
			}
			const tolerant = budget * 1.2;
			for (let cols = widest; cols >= 2; cols -= 1) {
				const layout = layoutFor(cols);
				if (layout.width <= tolerant) return layout;
			}
			return layoutFor(1);
		}
		/** The tween's easing: fast out of the gate, gently into place (ease-out cubic). */
		function easeOut(progress) {
			return 1 - (1 - Math.min(1, Math.max(0, progress))) ** 3;
		}
		/** Geometry of one box, or undefined when the tween has no previous slot for it. */
		function geometryOf(box) {
			return box === void 0 ? void 0 : {
				x: box.x,
				y: box.y,
				w: box.w,
				h: box.h
			};
		}
		/**
		* Interpolate one box between two geometries. A box with no `from` (it just
		* entered) stays at its target — the entrance animation owns that moment, and
		* sliding it in from a slot it never had would be a lie.
		*
		* @param from - the previously displayed geometry (undefined = just entered).
		* @param to - the target box.
		* @param progress - 0…1, already eased by the caller.
		*/
		function tweenBox(from, to, progress) {
			if (from === void 0) return to;
			const mix = (a, b) => a + (b - a) * progress;
			return {
				id: to.id,
				x: mix(from.x, to.x),
				y: mix(from.y, to.y),
				w: mix(from.w, to.w),
				h: mix(from.h, to.h)
			};
		}
		/**
		* The layout as it should be DRAWN right now: the target for a first render and
		* for a reader who asked for less motion, a tweened copy after that.
		*
		* @param layout - the freshly computed layout (the tween's target).
		* @returns boxes to render, plus the target canvas extent (the canvas never
		*   resizes mid-flight: the tween only moves the cards inside it).
		*/
		function useTweenedLayout(layout) {
			/** The geometry the current animation starts from (the last drawn state). */
			const fromRef = (0, react.useRef)(void 0);
			const [drawnBoxes, setDrawnBoxes] = (0, react.useState)(layout.boxes);
			(0, react.useEffect)(() => {
				const from = fromRef.current;
				if (from === void 0 || prefersReducedMotion$1()) {
					fromRef.current = layout.boxes;
					setDrawnBoxes(layout.boxes);
					return;
				}
				if (sameGeometry(from, layout.boxes)) {
					fromRef.current = layout.boxes;
					return;
				}
				let frame = 0;
				const started = performance.now();
				const step = () => {
					const progress = easeOut((performance.now() - started) / 220);
					const next = interpolate(from, layout.boxes, progress);
					fromRef.current = progress < 1 ? next : layout.boxes;
					setDrawnBoxes(next);
					if (progress < 1) frame = requestAnimationFrame(step);
				};
				frame = requestAnimationFrame(step);
				return () => {
					cancelAnimationFrame(frame);
				};
			}, [layout]);
			(0, react.useEffect)(() => () => {
				fromRef.current = void 0;
			}, []);
			/**
			* What to draw. The tween's boxes are completed with the TARGET geometry for
			* any node they do not carry yet: a node that just entered has no previous
			* slot to travel from, and the render that introduces it must already have a
			* box for it (its CSS entrance is that moment — leaving it out for the one
			* render before the effect runs would blink the whole node away).
			*/
			const boxes = (0, react.useMemo)(() => {
				for (const id of layout.boxes.keys()) if (!drawnBoxes.has(id)) {
					const merged = new Map(drawnBoxes);
					for (const [targetId, box] of layout.boxes) if (!merged.has(targetId)) merged.set(targetId, box);
					return merged;
				}
				return drawnBoxes;
			}, [drawnBoxes, layout]);
			return (0, react.useMemo)(() => ({
				boxes,
				width: layout.width,
				height: layout.height
			}), [
				boxes,
				layout.width,
				layout.height
			]);
		}
		/** Whether the reader asked the platform for less motion. */
		function prefersReducedMotion$1() {
			return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		/** Whether two box maps already agree on every geometry. */
		function sameGeometry(a, b) {
			if (a.size !== b.size) return false;
			for (const [id, box] of b) {
				const previous = a.get(id);
				if (previous === void 0) return false;
				if (previous.x !== box.x || previous.y !== box.y || previous.w !== box.w || previous.h !== box.h) return false;
			}
			return true;
		}
		/** One tweened copy of `to`, using `from` for the boxes that were on screen. */
		function interpolate(from, to, progress) {
			const out = /* @__PURE__ */ new Map();
			for (const [id, box] of to) out.set(id, tweenBox(geometryOf(from.get(id)), box, progress));
			return out;
		}
		// src/client/views/tasks-view-glide.ts
		/**
		* The transform that fits and centres the content, or undefined when the
		* container has no size yet (the sidebar mounts hidden at zero size, so a fit
		* before its first measure must do nothing rather than divide by zero).
		*/
		function fitTransform(input) {
			const { containerW, containerH } = input;
			if (containerW === 0 || containerH === 0) return void 0;
			const contentW = Math.max(input.minContentW, input.layoutW - input.pad * 2);
			const contentH = Math.max(input.minContentH, input.layoutH - input.pad * 2);
			const k = Math.max(input.minScale, Math.min((containerW - input.margin * 2) / contentW, (containerH - input.margin * 2) / contentH, input.maxScale));
			return {
				x: (containerW - contentW * k) / 2 - input.pad * k,
				y: Math.max(input.margin / 2, (containerH - contentH * k) / 2) - input.pad * k,
				k
			};
		}
		/**
		* One frame of a glide between two transforms.
		*
		* @param from - where the frame is.
		* @param to - where it is going.
		* @param progress - 0…1, already eased by the caller.
		*/
		function lerpTransform(from, to, progress) {
			const mix = (a, b) => a + (b - a) * progress;
			return {
				x: mix(from.x, to.x),
				y: mix(from.y, to.y),
				k: mix(from.k, to.k)
			};
		}
		// src/client/views/tasks-graph.tsx
		/**
		* The workflow-graph mode of the Tasks page: layered agent / workflow nodes
		* over bezier edges on a dotted grid, drag-pan from the BACKGROUND only
		* (never from a node — capturing pointers on the container retargets the
		* derived click and silently swallows node clicks), wheel pan and Ctrl+wheel /
		* trackpad pinch zoom to the cursor,
		* dashed phase frames, fold aggregate nodes, and the bottom-right horizontal
		* control cluster (view toggle / fold / zoom out / level / zoom in / fit)
		* that stays reachable in BOTH modes.
		*
		* Fitting: the canvas auto-fits while the reader has not touched the view,
		* re-running on container resize and layout growth (the sidebar mounts
		* hidden at zero size, so a one-shot fit on mount is not enough), centering
		* on both axes and scaling UP to {@link FIT_MAX_SCALE} so a small tree fills
		* the narrow panel instead of hugging the top-left corner.
		*
		* Cards: the node card recipe of tasks-graph.module.css with a TWO-line
		* clamped title (the card reserve in tasks-graph-layout.ts is sized for that
		* second line, plus one row per live / task line the card renders) and the
		* full name in the `title` attribute. While the root catalog hydrates, an
		* empty canvas shows the same hint as the tree (`loading`).
		*/
		/** Whether the reader asked the platform for less motion. */
		function prefersReducedMotion() {
			return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		function phaseFrameClass(index) {
			if (index <= 0) return graph_canvas_module_css_default.phaseFrame0;
			if (index === 1) return graph_canvas_module_css_default.phaseFrame1;
			if (index === 2) return graph_canvas_module_css_default.phaseFrame2;
			return graph_canvas_module_css_default.phaseFrame3;
		}
		/**
		* The zoom bounds of the canvas. The upper bound is deliberately above 1: on
		*  a narrow panel the reader zooms IN to read a card, and the fit's own cap
		*  (FIT_MAX_SCALE) is what keeps a two-node tree from ballooning.
		*/
		const ZOOM_MIN = .4;
		const ZOOM_MAX = 2;
		/** One display frame, not each wheel event, gets at most ~6% of zoom. */
		const WHEEL_ZOOM_FACTOR = 1.06;
		const WHEEL_ZOOM_RATE = .0014;
		const WHEEL_LINE_PX = 16;
		/** Native controls/editors keep their own wheel behavior (nodes remain a canvas). */
		const WHEEL_NATIVE_TARGET = "[data-graph-controls], button, input, textarea, select, a[href], [role=\"slider\"], [role=\"spinbutton\"], [contenteditable]:not([contenteditable=\"false\"])";
		/** Upper bound of the auto-fit scale (never balloon a two-node tree). */
		const FIT_MAX_SCALE = 1.3;
		/** Breathing room the fit leaves around the CONTENT box, per axis. */
		const FIT_MARGIN = 24;
		/** How much of the canvas must stay on screen while panning (px). */
		const PAN_KEEP = 72;
		/** The perpendicular stub each connector leaves a card with (px, pre-scale). */
		const EDGE_STUB = 8;
		/** Drag-vs-click separation: pointer travel below this stays a click. */
		const CLICK_TOLERANCE_PX = 4;
		/**
		* The card kind of one agent node: the node's own role decides the badge, so a
		* teammate never reads as a plain subagent and the root never reads as a child.
		*/
		function agentCardKind(node) {
			if (node.team?.role === "teammate") return "teammate";
			return node.parentId === void 0 ? "main" : "subagent";
		}
		/** Members of one run that already reported an outcome. */
		function doneMembers(node) {
			let done = 0;
			for (const phase of node.run.phases) for (const member of phase.members) if (member.outcome !== void 0) done += 1;
			return done;
		}
		/** Members of one run across every phase. */
		function totalMembers(node) {
			let total = 0;
			for (const phase of node.run.phases) total += phase.members.length;
			return total;
		}
		/**
		* The shared view-mode toggle (glyph + label) both modes render in their
		*  bottom-right control cluster.
		*/
		function ViewModeToggle(props) {
			const { mode, onModeChange } = props;
			const toTree = mode === "graph";
			const label = toTree ? t("tasksViewTree") : t("tasksViewGraph");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
				variant: "ghost",
				size: "sm",
				className: task_card_module_css_default.controlText,
				icon: toTree ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconTreeCornerRegular, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkflowGlyph, { size: 13 }),
				"aria-label": t(toTree ? "tasksViewSwitchToTree" : "tasksViewSwitchToGraph"),
				title: t(toTree ? "tasksViewSwitchToTree" : "tasksViewSwitchToGraph"),
				onClick: () => {
					onModeChange(toTree ? "tree" : "graph");
				},
				children: label
			});
		}
		/** The fold toggle (expand / re-collapse the settled aggregates). */
		/**
		* The cluster's fold switch. Its glyph names the action it will take, not the
		* state it is in: while the settled nodes are folded the button offers to
		* EXPAND (chevron down), and while they are open it offers to FOLD (chevron
		* up, the same collapse direction the cards' own bar buttons wear). The old
		* single checklist glyph read identically in both states, which is what the
		* reader reported as "折叠按钮和展开一样".
		*/
		function FoldToggleButton(props) {
			const { folded, onToggleFold } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
				variant: "ghost",
				size: "sm",
				className: clsx(task_card_module_css_default.controlBtn, folded && task_card_module_css_default.controlBtnActive),
				icon: folded ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { size: 13 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronUpOutlineRegular, { size: 13 }),
				"aria-pressed": folded,
				"aria-label": t(folded ? "tasksFoldExpand" : "tasksFoldCollapse"),
				title: t(folded ? "tasksFoldExpand" : "tasksFoldCollapse"),
				onClick: onToggleFold
			});
		}
		function TasksGraph(props) {
			const { nodes, folded, rootId, onNodeInfo, onWorkflowInfo, onOpenTask, onToggleFold, onExpandGroup, onFoldNode, mode, onModeChange, loading } = props;
			const containerRef = (0, react.useRef)(null);
			const [tf, setTf] = (0, react.useState)({
				x: 0,
				y: 0,
				k: 1
			});
			const [dragging, setDragging] = (0, react.useState)(false);
			/** Pointer travel of the in-flight gesture (click suppression). */
			const travelRef = (0, react.useRef)(0);
			/** The reader moved/zoomed: stop auto-fitting over their view. */
			const touchedRef = (0, react.useRef)(false);
			const tfRef = (0, react.useRef)(tf);
			/** Event handoffs in one frame must see the latest commit, before React paints. */
			const commitTf = (0, react.useCallback)((next) => {
				tfRef.current = next;
				setTf(next);
			}, []);
			const wheelBatcher = (0, react.useRef)(createFrameBatcher()).current;
			const pendingWheelRef = (0, react.useRef)(null);
			/** A newer pointer/button/fit intent wins over an unpainted wheel frame. */
			const cancelWheel = (0, react.useCallback)(() => {
				wheelBatcher.dispose();
				pendingWheelRef.current = null;
			}, [wheelBatcher]);
			const panBatcher = (0, react.useRef)(createFrameBatcher()).current;
			const pendingPanRef = (0, react.useRef)(null);
			const panActiveRef = (0, react.useRef)(false);
			const draggingRef = (0, react.useRef)(false);
			const panCleanupRef = (0, react.useRef)(null);
			/** End pointer ownership without applying a stale queued pan. */
			const cancelPan = (0, react.useCallback)(() => {
				panCleanupRef.current?.();
				panCleanupRef.current = null;
				panBatcher.dispose();
				pendingPanRef.current = null;
				panActiveRef.current = false;
				draggingRef.current = false;
				setDragging(false);
			}, [panBatcher]);
			/** Container width drives the sibling-band wrap (see bandColsFor). */
			const [width, setWidth] = (0, react.useState)(0);
			const layout = (0, react.useMemo)(() => layoutTasksGraphForWidth(nodes, width, GRAPH_FIT_MIN_SCALE), [nodes, width]);
			/**
			* What is actually drawn: the layout tweened towards, frame by frame, in the
			* canvas's OWN coordinates (see tasks-layout-tween.ts — a screen-space FLIP
			* library cannot work under the fit's scale). Cards, connectors and phase
			* frames all read it, so the lines travel WITH the cards instead of snapping
			* to the new geometry.
			*/
			const drawn = useTweenedLayout(layout);
			const edges = (0, react.useMemo)(() => tasksEdges(nodes), [nodes]);
			const nodeById = (0, react.useMemo)(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
			/** A running view glide (see fit): cancelled by any reader gesture. */
			const glideRef = (0, react.useRef)(0);
			/** Stop a glide where it is (the reader took the wheel). */
			const stopGlide = (0, react.useCallback)(() => {
				if (glideRef.current !== 0) {
					cancelAnimationFrame(glideRef.current);
					glideRef.current = 0;
				}
			}, []);
			/**
			* The frame the auto-fit wants right now, or undefined before the container
			* has been measured (the sidebar mounts hidden at zero size). The arithmetic
			* lives in tasks-view-glide.ts, where a test can reach it.
			*/
			const fitTarget = (0, react.useCallback)(() => {
				const container = containerRef.current;
				if (container === null) return void 0;
				return fitTransform({
					containerW: container.clientWidth,
					containerH: container.clientHeight,
					layoutW: layout.width,
					layoutH: layout.height,
					pad: 16,
					minContentW: 190,
					minContentH: 107,
					margin: FIT_MARGIN,
					minScale: GRAPH_FIT_MIN_SCALE,
					maxScale: FIT_MAX_SCALE
				});
			}, [layout.width, layout.height]);
			/**
			* Put the frame where the fit wants it, either at once (a resize while the
			* reader drags the panel edge, a fresh session) or as a GLIDE — the layout
			* tween moves the cards, and the frame has to travel with them instead of
			* jumping to the new framing a frame later. That glide is what makes "stay
			* auto-fitted" and "never yank the view" the same behavior.
			*
			* @param animate - glide instead of snapping.
			*/
			const applyFit = (0, react.useCallback)((animate) => {
				cancelWheel();
				cancelPan();
				stopGlide();
				const target = fitTarget();
				if (target === void 0) return;
				if (!animate || prefersReducedMotion()) {
					commitTf(target);
					return;
				}
				const from = tfRef.current;
				const started = performance.now();
				const step = () => {
					const progress = easeOut((performance.now() - started) / 220);
					commitTf(lerpTransform(from, target, progress));
					glideRef.current = progress < 1 ? requestAnimationFrame(step) : 0;
				};
				glideRef.current = requestAnimationFrame(step);
			}, [
				cancelPan,
				cancelWheel,
				commitTf,
				fitTarget,
				stopGlide
			]);
			/** The reader's own re-fit (the ⌂ button and a background double-click). */
			const fit = (0, react.useCallback)(() => {
				applyFit(true);
			}, [applyFit]);
			/**
			* Keep the canvas reachable: a pan or a zoom-out may never push the whole
			* graph off screen (the classic "I dragged it away and cannot find it").
			* `PAN_KEEP` px of content stay inside the container on every axis.
			*/
			const clampTf = (0, react.useCallback)((next) => {
				const container = containerRef.current;
				if (container === null) return next;
				const cw = container.clientWidth;
				const ch = container.clientHeight;
				const w = layout.width * next.k;
				const h = layout.height * next.k;
				const minX = Math.min(PAN_KEEP, cw - PAN_KEEP) - w;
				const maxX = Math.max(PAN_KEEP, cw - PAN_KEEP);
				const minY = Math.min(PAN_KEEP, ch - PAN_KEEP) - h;
				const maxY = Math.max(PAN_KEEP, ch - PAN_KEEP);
				return {
					x: Math.min(maxX, Math.max(minX, next.x)),
					y: Math.min(maxY, Math.max(minY, next.y)),
					k: next.k
				};
			}, [layout.width, layout.height]);
			/** The ⌂ button: refit AND re-enable auto-fit for later resizes. */
			const refit = (0, react.useCallback)(() => {
				touchedRef.current = false;
				fit();
			}, [fit]);
			/** The newest `applyFit`, so the effects below can depend on WHAT changed. */
			const fitRef = (0, react.useRef)(applyFit);
			fitRef.current = applyFit;
			(0, react.useLayoutEffect)(() => {
				touchedRef.current = false;
				fitRef.current(false);
			}, [rootId]);
			(0, react.useEffect)(() => {
				if (!touchedRef.current) fitRef.current(true);
			}, [layout.width, layout.height]);
			(0, react.useEffect)(() => {
				const container = containerRef.current;
				if (container === null || typeof ResizeObserver === "undefined") return;
				const observer = new ResizeObserver((entries) => {
					const rect = entries[0]?.contentRect;
					if (rect !== void 0) setWidth((current) => Math.abs(current - rect.width) < 2 ? current : rect.width);
					if (!touchedRef.current) fit();
				});
				observer.observe(container);
				return () => {
					observer.disconnect();
				};
			}, [fit]);
			/**
			* Plain wheel pans; Ctrl+wheel (also trackpad pinch) zooms to the cursor.
			* Compose/clamp every event but paint once per frame. The scale budget is
			* relative to the FRAME'S starting scale, never a fresh 6% per event: a large
			* delta or a burst cannot compound straight to a zoom bound.
			* A background pointer pan owns its whole gesture, so wheel cannot race it.
			*/
			(0, react.useEffect)(() => {
				const container = containerRef.current;
				if (container === null) return;
				const onWheel = (event) => {
					if (event.target instanceof Element && event.target.closest(WHEEL_NATIVE_TARGET) !== null) return;
					const cw = container.clientWidth;
					const ch = container.clientHeight;
					if (cw <= 0 || ch <= 0) return;
					event.preventDefault();
					if (panActiveRef.current) return;
					const unitX = event.deltaMode === 1 ? WHEEL_LINE_PX : event.deltaMode === 2 ? cw : 1;
					const unitY = event.deltaMode === 1 ? WHEEL_LINE_PX : event.deltaMode === 2 ? ch : 1;
					const dx = event.deltaX * unitX;
					const dy = event.deltaY * unitY;
					if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
					const pending = pendingWheelRef.current;
					const base = pending?.tf ?? tfRef.current;
					const startK = pending?.startK ?? base.k;
					let next;
					if (event.ctrlKey) {
						const k = Math.min(ZOOM_MAX, startK * WHEEL_ZOOM_FACTOR, Math.max(ZOOM_MIN, startK / WHEEL_ZOOM_FACTOR, base.k * Math.exp(-dy * WHEEL_ZOOM_RATE)));
						if (k === base.k) return;
						const rect = container.getBoundingClientRect();
						const mx = event.clientX - rect.left;
						const my = event.clientY - rect.top;
						next = {
							x: mx - (mx - base.x) * (k / base.k),
							y: my - (my - base.y) * (k / base.k),
							k
						};
					} else {
						if (dx === 0 && dy === 0) return;
						next = {
							x: base.x - dx,
							y: base.y - dy,
							k: base.k
						};
					}
					touchedRef.current = true;
					stopGlide();
					pendingWheelRef.current = {
						tf: clampTf(next),
						startK
					};
					wheelBatcher.schedule(() => {
						const latest = pendingWheelRef.current;
						if (latest === null) return;
						pendingWheelRef.current = null;
						if (container.clientWidth <= 0 || container.clientHeight <= 0) return;
						commitTf(clampTf(latest.tf));
					});
				};
				container.addEventListener("wheel", onWheel, { passive: false });
				return () => {
					container.removeEventListener("wheel", onWheel);
					cancelWheel();
				};
			}, [
				cancelWheel,
				clampTf,
				commitTf,
				stopGlide,
				wheelBatcher
			]);
			/** Toolbar steps are absolute percentage points, not scale multipliers. */
			const zoomBy = (0, react.useCallback)((step) => {
				cancelWheel();
				cancelPan();
				stopGlide();
				const container = containerRef.current;
				const { x, y, k } = tfRef.current;
				const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, k + step));
				if (next === k || container === null || container.clientWidth <= 0 || container.clientHeight <= 0) return;
				touchedRef.current = true;
				const mx = container.clientWidth / 2;
				const my = container.clientHeight / 2;
				commitTf(clampTf({
					x: mx - (mx - x) * (next / k),
					y: my - (my - y) * (next / k),
					k: next
				}));
			}, [
				cancelPan,
				cancelWheel,
				clampTf,
				commitTf,
				stopGlide
			]);
			/**
			* Drag-pan. The gesture only ever starts on the BACKGROUND: a pointerdown
			* on a node (or the control cluster) is left alone, so the node's own click
			* fires. Listeners live on `window` — never `setPointerCapture` on the
			* container, which retargets the derived click event and silently kills
			* every node interaction.
			*/
			/**
			* Double-clicking the BACKGROUND re-fits and hands the view back to auto-fit
			* (the gesture a pan/zoom away from the graph needs); a double-click on a
			* card stays the card's own.
			*/
			const onDoubleClick = (0, react.useCallback)((event) => {
				const target = event.target;
				if (target.closest("[data-graph-node]") !== null) return;
				if (target.closest("[data-graph-controls]") !== null) return;
				refit();
			}, [refit]);
			/**
			* The pan is applied at most once per animation frame. A pointer stream fires
			* several times faster than the display (a 1000 Hz mouse, a trackpad, some
			* Electron builds), and committing every move re-renders the whole canvas —
			* cards and edges — at event cadence. The latest position is composed in a
			* ref and the frame task reads it, so coalescing loses nothing; release
			* flushes synchronously so the final position is never dropped.
			*/
			(0, react.useEffect)(() => () => {
				panCleanupRef.current?.();
				panCleanupRef.current = null;
				panActiveRef.current = false;
				pendingPanRef.current = null;
				panBatcher.dispose();
				cancelWheel();
				stopGlide();
			}, [
				cancelWheel,
				panBatcher,
				stopGlide
			]);
			const onPointerDown = (0, react.useCallback)((event) => {
				if (event.button !== 0) return;
				cancelWheel();
				cancelPan();
				stopGlide();
				travelRef.current = 0;
				const target = event.target;
				if (target.closest("[data-graph-node]") !== null) return;
				if (target.closest(WHEEL_NATIVE_TARGET) !== null) return;
				const startX = event.clientX;
				const startY = event.clientY;
				panActiveRef.current = true;
				const { x, y } = tfRef.current;
				const onMove = (move) => {
					const dx = move.clientX - startX;
					const dy = move.clientY - startY;
					travelRef.current = Math.max(travelRef.current, Math.abs(dx) + Math.abs(dy));
					if (travelRef.current <= CLICK_TOLERANCE_PX) return;
					touchedRef.current = true;
					if (!draggingRef.current) {
						draggingRef.current = true;
						setDragging(true);
					}
					pendingPanRef.current = {
						x: x + dx,
						y: y + dy,
						k: tfRef.current.k
					};
					panBatcher.schedule(() => {
						const pending = pendingPanRef.current;
						if (pending === null) return;
						pendingPanRef.current = null;
						commitTf(clampTf(pending));
					});
				};
				const cleanup = () => {
					window.removeEventListener("pointermove", onMove);
					window.removeEventListener("pointerup", onUp);
					window.removeEventListener("pointercancel", onUp);
				};
				const onUp = () => {
					cleanup();
					panCleanupRef.current = null;
					panBatcher.flushNow();
					panActiveRef.current = false;
					draggingRef.current = false;
					setDragging(false);
				};
				panCleanupRef.current = cleanup;
				window.addEventListener("pointermove", onMove);
				window.addEventListener("pointerup", onUp);
				window.addEventListener("pointercancel", onUp);
			}, [
				cancelPan,
				cancelWheel,
				clampTf,
				commitTf,
				panBatcher,
				stopGlide
			]);
			/** Suppress node clicks that ended a drag gesture. */
			const clickAllowed = (0, react.useCallback)(() => travelRef.current <= CLICK_TOLERANCE_PX, []);
			const phaseFrames = (0, react.useMemo)(() => {
				const frames = [];
				for (const node of nodes) {
					if (node.kind !== "workflow") continue;
					const runNode = node;
					runNode.run.phases.forEach((phase, phaseIndex) => {
						const boxes = [];
						for (const member of phase.members) {
							const id = member.childId !== "" ? member.childId : `wfmember:${runNode.run.runId}:${member.seq}`;
							const box = drawn.boxes.get(id);
							if (box !== void 0) boxes.push(box);
						}
						if (boxes.length === 0) return;
						const x1 = Math.min(...boxes.map((box) => box.x)) - 12;
						const y1 = Math.min(...boxes.map((box) => box.y)) - 20;
						const x2 = Math.max(...boxes.map((box) => box.x + box.w)) + 12;
						const y2 = Math.max(...boxes.map((box) => box.y + box.h)) + 12;
						frames.push({
							key: `${runNode.id}:${phaseIndex}`,
							title: phase.title,
							index: phaseIndex,
							x: x1,
							y: y1,
							w: x2 - x1,
							h: y2 - y1
						});
					});
				}
				return frames;
			}, [nodes, drawn]);
			/**
			* The connector between two boxes: a straight PERPENDICULAR stub out of the
			* parent's bottom and into the child's top, joined by one bezier. The stubs
			* are what make the hierarchy legible where several lines leave one card —
			* a pure bottom-center-to-top-center bezier leaves at an angle, so a ranked
			* tree reads as a fan of diagonals over the cards between the rows.
			*/
			const edgePath = (from, to) => {
				const x1 = from.x + from.w / 2;
				const y1 = from.y + from.h;
				const x2 = to.x + to.w / 2;
				const y2 = to.y;
				const span = Math.max(0, y2 - y1);
				const stub = Math.min(EDGE_STUB, span / 3);
				const dy = Math.max(16, (y2 - y1 - stub * 2) / 2);
				return `M ${x1} ${y1} L ${x1} ${y1 + stub} C ${x1} ${y1 + stub + dy} ${x2} ${y2 - stub - dy} ${x2} ${y2 - stub} L ${x2} ${y2}`;
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: graph_canvas_module_css_default.graphView,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: containerRef,
					className: clsx(graph_canvas_module_css_default.canvas, dragging && graph_canvas_module_css_default.canvasDragging),
					role: "group",
					"aria-label": t("tasksViewGraph"),
					"aria-description": t("tasksCanvasHint"),
					onPointerDown,
					onDoubleClick,
					children: [
						loading === true && nodes.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: tasks_canvas_module_css_default.loading,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LoadingIndicator, {
								label: t("loading"),
								inline: true
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: graph_canvas_module_css_default.canvasInner,
							style: {
								width: layout.width,
								height: layout.height,
								transform: `translate(${tf.x}px, ${tf.y}px) scale(${tf.k})`
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									className: graph_canvas_module_css_default.edges,
									width: layout.width,
									height: layout.height,
									"aria-hidden": "true",
									children: edges.map((edge) => {
										const from = drawn.boxes.get(edge.from);
										const to = drawn.boxes.get(edge.to);
										if (from === void 0 || to === void 0) return null;
										const target = nodeById.get(edge.to);
										return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
											className: clsx(graph_canvas_module_css_default.edge, edge.kind === "team" && graph_canvas_module_css_default.edgeTeam, edge.kind === "workflow" && graph_canvas_module_css_default.edgeWorkflow, target?.kind === "fold" && graph_canvas_module_css_default.edgeFold),
											d: edgePath(from, to)
										}, `${edge.from}->${edge.to}`);
									})
								}),
								phaseFrames.map((frame) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: clsx(graph_canvas_module_css_default.phaseFrame, phaseFrameClass(frame.index)),
									style: {
										left: frame.x,
										top: frame.y,
										width: frame.w,
										height: frame.h
									},
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: graph_canvas_module_css_default.phaseLabel,
										children: frame.title ?? t("workflowPhaseUnnamed")
									})
								}, frame.key)),
								nodes.map((node, index) => {
									const box = drawn.boxes.get(node.id);
									if (box === void 0) return null;
									const style = {
										left: box.x,
										top: box.y,
										width: 190,
										minHeight: box.h,
										animationDelay: `${Math.min(index, 9) * 26}ms`
									};
									if (node.kind === "fold") return renderFoldNode(node, style, onExpandGroup, clickAllowed);
									if (node.kind === "workflow") return renderWorkflowNode(node, style, onWorkflowInfo, clickAllowed);
									return renderAgentNode(node, style, onNodeInfo, onOpenTask, clickAllowed, onFoldNode, props.AgentCardBadges);
								})
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: task_card_module_css_default.controls,
							"data-graph-controls": true,
							title: t("tasksCanvasHint"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ViewModeToggle, {
									mode,
									onModeChange
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FoldToggleButton, {
									folded,
									onToggleFold
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "ghost",
									size: "sm",
									className: task_card_module_css_default.controlBtn,
									"aria-label": t("tasksZoomOut"),
									title: t("tasksZoomOut"),
									onClick: () => {
										zoomBy(-.1);
									},
									children: "−"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: task_card_module_css_default.controlZoomLevel,
									"aria-hidden": "true",
									children: [Math.round(tf.k * 100), "%"]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "ghost",
									size: "sm",
									className: task_card_module_css_default.controlBtn,
									"aria-label": t("tasksZoomIn"),
									title: t("tasksZoomIn"),
									onClick: () => {
										zoomBy(.1);
									},
									children: "+"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.Button, {
									variant: "ghost",
									size: "sm",
									className: task_card_module_css_default.controlBtn,
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconFullscreenOutlineRegular, { size: 13 }),
									"aria-label": t("tasksZoomFit"),
									title: t("tasksZoomFit"),
									onClick: refit
								})
							]
						})
					]
				})
			});
		}
		/** One agent node card: identity on top, the state bar at the bottom. */
		function renderAgentNode(node, style, onNodeInfo, onOpenTask, clickAllowed, onFold, AgentCardBadges) {
			const settled = node.state === "done" || node.state === "error";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				"data-graph-node": node.id,
				"data-depth": node.depth,
				role: "button",
				tabIndex: -1,
				"aria-label": agentAccessibleLabel(node),
				"aria-current": node.current ? "true" : void 0,
				className: clsx(graph_canvas_module_css_default.node, node.team?.role === "teammate" && graph_canvas_module_css_default.nodeTeam, node.current && graph_canvas_module_css_default.nodeCurrent, settled && !node.current && graph_canvas_module_css_default.nodeSettled, node.state === "error" && graph_canvas_module_css_default.nodeError),
				style,
				onClick: (event) => {
					if (!clickAllowed()) return;
					onNodeInfo(node, event.currentTarget);
				},
				children: /* @__PURE__ */ (0, react.createElement)(AgentCardContents, {
					...AgentCardBadges === void 0 ? {} : { AgentCardBadges },
					key: localeSignature(),
					node,
					onOpenTask,
					onFold
				})
			}, node.id);
		}
		/** Position changes do not rebuild the card's text, badges or task controls. */
		const AgentCardContents = (0, react.memo)((props) => {
			const { node, onOpenTask, onFold, AgentCardBadges } = props;
			/**
			* Whether this card offers its own fold chevron. A WAITING member counts:
			* it is not executing either, and the chevron is the reader's own trigger
			* (independent of the page-level rule and of the idle head count). The
			* `settled` flag stays a separate idea — that one controls how the card
			* RECEDES, and an idle teammate is not finished work.
			*
			* The ROOT never offers it: the model pushes the root card unconditionally
			* (it is the page's anchor and its tree's parent), so a chevron there is a
			* control that cannot fire — exactly the dead-button shape the manual-fold
			* design set out to avoid (issue #784). `parentId` is absent on the root row
			* and only there.
			*/
			const foldable = (node.state === "done" || node.state === "error" || node.state === "idle") && node.parentId !== void 0;
			/** The merged process line the bar shows in place of the state word. */
			const activity = activityLine(node);
			/** The identity word beside the kind badge. */
			const chip = agentChip(node);
			/**
			* The newest assistant text, under the name: what the node is SAYING (a
			* running child) or said last (a settled one). The bar keeps the merged
			* activity — the two answer different questions — and the line count comes
			* from the layout so the card never renders taller than its box.
			*/
			const tail = node.live?.text === void 0 ? void 0 : flatten(node.live.text);
			const model = agentModelLabels(node);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardTop, {
				kind: agentCardKind(node),
				badges: null,
				depth: node.depth,
				...node.phase === void 0 ? {} : { phase: node.phase },
				...chip === void 0 ? {} : { chip },
				...tail === void 0 ? {} : { text: {
					value: tail,
					lines: textTailLines(tail)
				} },
				name: node.label,
				...model === void 0 ? {} : { model },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskLine, {
					tasks: node.tasks,
					onOpenTask
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardBar, {
				state: node.state,
				running: node.state === "running",
				...activity === void 0 ? {} : { activity },
				...foldable && !node.current && onFold !== void 0 ? { onFold: () => {
					onFold(node);
				} } : {}
			})] });
		});
		/** One workflow run node card: same frame, its own badges and state. */
		function renderWorkflowNode(node, style, onWorkflowInfo, clickAllowed) {
			const running = node.run.status === "running";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-graph-node": node.id,
				"data-depth": node.depth,
				role: "button",
				tabIndex: -1,
				"aria-label": `${node.run.name} ${workflowMeta(node)}`,
				className: clsx(graph_canvas_module_css_default.node, graph_canvas_module_css_default.nodeWorkflow, !running && graph_canvas_module_css_default.nodeSettled),
				style,
				onClick: (event) => {
					if (!clickAllowed()) return;
					onWorkflowInfo(node, event.currentTarget);
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardTop, {
					kind: "workflow",
					depth: node.depth,
					name: node.run.name,
					meta: workflowMeta(node)
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardBar, {
					state: running ? "running" : "done",
					running,
					stateWord: false,
					activity: t("workflowMembers", {
						done: doneMembers(node),
						total: totalMembers(node)
					})
				})]
			}, node.id);
		}
		/**
		* One fold aggregate node: the finished or the waiting members of one parent,
		* collapsed. Its bar is the action row — the group's own glyph, the word that
		* names what a click does, and the expand chevron — so the whole card stays one
		* click target.
		*
		* The count is printed ONCE: the badge above names it, so the bar carries the
		* ACTION instead (a bare chevron in an otherwise empty strip read as a broken
		* card), plus the one fact the badge cannot say — a stray failure ("出错 N"
		* would otherwise hide inside the ✓). The full tally stays the card's
		* accessible name and tooltip, which a screen reader reads instead of the
		* badge's inner text.
		*/
		function renderFoldNode(node, style, onExpandGroup, clickAllowed) {
			const errors = foldErrorTally(node);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-graph-node": node.id,
				"data-depth": node.depth,
				role: "button",
				tabIndex: -1,
				"aria-label": `${foldTally(node)} · ${t("tasksFoldExpand")}`,
				className: clsx(graph_canvas_module_css_default.node, graph_canvas_module_css_default.nodeFold),
				style,
				onClick: () => {
					if (!clickAllowed()) return;
					onExpandGroup(node);
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardTop, {
					kind: "fold",
					count: node.count,
					foldKind: node.foldKind,
					depth: node.depth,
					name: foldPreviews(node.previews, node.count),
					extraClass: task_card_module_css_default.cardNamePlain
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(CardBar, {
					state: node.foldKind === "idle" ? "idle" : "done",
					stateWord: false,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: task_card_module_css_default.barFoldGlyph,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FoldGlyph, { size: 10 })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: task_card_module_css_default.barAction,
							title: foldTally(node),
							children: t("tasksFoldExpandShort")
						}),
						errors !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: task_card_module_css_default.barError,
							children: errors
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: task_card_module_css_default.barFold,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { size: 12 })
						})
					]
				})]
			}, node.id);
		}
		// src/client/views/tasks-tree.tsx
		/**
		* The tree mode of the Tasks page: the SAME unified model rendered as the
		* classic indentation tree — nested children on a hairline thread, the plugin's
		* row metrics (12px title / 11px mono meta), the left accent bar on the current
		* session, dashed fold rows, and the shared bottom-right control cluster (view
		* toggle + fold toggle) so switching back is always possible.
		*
		* Behaviour contract: `role="tree"` / `role="treeitem"` + `aria-level`, a
		* `[data-tasks-row]` focus order, ArrowUp / ArrowDown / Home / End focus moves,
		* Enter / Space activation, and the fold rows (a fold row reveals its OWN
		* group; the control cluster keeps the page-level switch).
		*
		* A 2px accent bar marks the current session. Settled rows recede and
		* truncated labels, workflow names and fold previews keep their full text
		* in `title`.
		*/
		/**
		* One nesting level of the tree: it exists as a COMPONENT so every level can own
		* a FLIP host of its own. The library watches a container's direct children
		* only, so a single host on the scroll container would animate the top level and
		* leave every nested fold to blink — the reader's "嵌套层级也要有动效".
		*/
		/** The human name of a row, whatever kind it is (the disclosure names it). */
		function nodeLabel(node) {
			if (node.kind === "agent") return node.label;
			if (node.kind === "workflow") return node.run.name;
			return foldTally(node);
		}
		function TreeLevel(props) {
			const ref = (0, react.useRef)(null);
			props.visible;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: tasks_tree_module_css_default.treeKids,
				ref,
				children: props.items
			});
		}
		function TasksTree(props) {
			const { visible = true, nodes, folded, collapsedIds, onToggleCollapse, onCollapseAll, onExpandAll, onNodeInfo, onWorkflowInfo, onOpenTask, onToggleFold, onExpandGroup, mode, onModeChange, loading } = props;
			const bodyRef = (0, react.useRef)(null);
			/** children by parent id (model order preserved). */
			const childrenOf = (0, react.useMemo)(() => {
				const map = /* @__PURE__ */ new Map();
				const ids = new Set(nodes.map((node) => node.id));
				for (const node of nodes) {
					const parent = node.parentId !== void 0 && ids.has(node.parentId) ? node.parentId : "";
					const list = map.get(parent);
					if (list === void 0) map.set(parent, [node]);
					else list.push(node);
				}
				return map;
			}, [nodes]);
			/** Arrow-key navigation over the visible rows (official catalog recipe). */
			const focusAt = (0, react.useCallback)((index) => {
				const items = bodyRef.current?.querySelectorAll("[data-tasks-row]") ?? [];
				if (items.length === 0) return;
				items[(index + items.length) % items.length]?.focus();
			}, []);
			const onTreeKeyDown = (0, react.useCallback)((event) => {
				const items = bodyRef.current?.querySelectorAll("[data-tasks-row]") ?? [];
				const index = Array.prototype.indexOf.call(items, document.activeElement);
				if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
					const row = items[index];
					const nodeId = row?.getAttribute("data-tree-node") ?? void 0;
					const expandable = row?.getAttribute("data-tree-expandable") === "true";
					const collapsed = row?.getAttribute("aria-expanded") === "false";
					event.preventDefault();
					if (event.key === "ArrowRight") {
						if (nodeId !== void 0 && expandable && collapsed) {
							onToggleCollapse(nodeId);
							return;
						}
						focusAt(index + 1);
						return;
					}
					if (nodeId !== void 0 && expandable && !collapsed) {
						onToggleCollapse(nodeId);
						return;
					}
					const level = Number(row?.getAttribute("aria-level") ?? "1");
					for (let cursor = index - 1; cursor >= 0; cursor -= 1) if (Number(items[cursor]?.getAttribute("aria-level") ?? "0") < level) {
						focusAt(cursor);
						return;
					}
					return;
				}
				if (event.key === "ArrowDown") {
					event.preventDefault();
					focusAt(index + 1);
				} else if (event.key === "ArrowUp") {
					event.preventDefault();
					focusAt(index < 0 ? items.length - 1 : index - 1);
				} else if (event.key === "Home") {
					event.preventDefault();
					focusAt(0);
				} else if (event.key === "End") {
					event.preventDefault();
					focusAt(items.length - 1);
				}
			}, [focusAt, onToggleCollapse]);
			const activateOnKey = (event, action) => {
				if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					event.stopPropagation();
					action();
				}
			};
			/** One row plus its nested children. The .treeChild wrapper draws the connector. */
			const renderNode = (node, depth, last) => {
				const children = childrenOf.get(node.id) ?? [];
				/** The mode chip this row shows (also decides what the mono line holds). */
				const chip = node.kind === "agent" ? agentChip(node) : void 0;
				const model = node.kind === "agent" ? agentModelLabels(node) : void 0;
				const badgeSessionId = node.kind === "agent" ? void 0 : void 0;
				const AgentCardBadges = props.AgentCardBadges;
				/**
				* The row's own wrapper is the child of its parent's level: it draws the
				* elbow that connects it to that level's thread, and the LAST sibling stops
				* its segment at the row's marker so the thread never hangs past the group.
				*/
				/** Whether this row's subtree is folded away right now. */
				const collapsed = children.length > 0 && collapsedIds.has(node.id);
				const wrap = (body) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: clsx(tasks_tree_module_css_default.treeChild, last && tasks_tree_module_css_default.treeChildLast),
					children: [body, children.length > 0 && !collapsed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TreeLevel, {
						visible,
						items: children.map((child) => renderNode(child, depth + 1, child === children[children.length - 1]))
					})]
				}, node.id);
				/**
				* The row's own disclosure control, placed at the row's END like the canvas
				* card's own chevron (and measured the same 16px). Rendered only for a row
				* that has children: a leaf gets no dead control, and the reader can read
				* the row's shape from the chevron's direction alone.
				*/
				const disclosure = children.length === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
					size: "sm",
					className: tasks_tree_module_css_default.treeDisclosure,
					label: `${t(collapsed ? "tasksTreeExpandRow" : "tasksTreeCollapseRow")} ${nodeLabel(node)}`,
					title: t(collapsed ? "tasksTreeExpandRow" : "tasksTreeCollapseRow"),
					icon: collapsed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronRightOutlineRegular, { size: 12 }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { size: 12 }),
					onClick: (event) => {
						event.stopPropagation();
						onToggleCollapse(node.id);
					}
				});
				return wrap(node.kind === "fold" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					"data-tasks-row": true,
					role: "treeitem",
					tabIndex: 0,
					"aria-level": depth + 1,
					"aria-label": `${foldTally(node)} · ${t("tasksFoldExpand")}`,
					className: clsx(tasks_tree_module_css_default.treeRow, tasks_tree_module_css_default.treeFoldRow),
					"data-tree-node": node.id,
					"data-tree-expandable": children.length > 0 ? "true" : void 0,
					"aria-expanded": children.length === 0 ? void 0 : !collapsed,
					onClick: () => {
						onExpandGroup(node);
					},
					onKeyDown: (event) => {
						activateOnKey(event, () => {
							onExpandGroup(node);
						});
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: tasks_tree_module_css_default.treeGlyph,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FoldGlyph, {})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: tasks_tree_module_css_default.treeContent,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: tasks_tree_module_css_default.treeTitle,
								children: [foldTally(node), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: tasks_tree_module_css_default.treeMeta,
									children: t("tasksFoldExpand")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tasks_tree_module_css_default.treeMeta,
								title: foldPreviews(node.previews, node.count),
								children: foldPreviews(node.previews, node.count)
							})]
						}),
						disclosure
					]
				}, node.id) : node.kind === "workflow" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					"data-tasks-row": true,
					role: "treeitem",
					tabIndex: 0,
					"aria-level": depth + 1,
					"aria-label": `${node.run.name} ${workflowMeta(node)}`,
					"data-tree-node": node.id,
					"data-tree-expandable": children.length > 0 ? "true" : void 0,
					"aria-expanded": children.length === 0 ? void 0 : !collapsed,
					className: clsx(tasks_tree_module_css_default.treeRow, node.run.status !== "running" && tasks_tree_module_css_default.treeRowSettled),
					onClick: (event) => {
						onWorkflowInfo(node, event.currentTarget);
					},
					onKeyDown: (event) => {
						activateOnKey(event, () => {
							onWorkflowInfo(node, event.currentTarget);
						});
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
							className: tasks_tree_module_css_default.treeDot,
							state: node.run.status === "running" ? "ongoing" : "done",
							size: 6
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: tasks_tree_module_css_default.treeGlyph,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkflowGlyph, {})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: tasks_tree_module_css_default.treeContent,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tasks_tree_module_css_default.treeTitle,
								title: node.run.name,
								children: node.run.name
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: tasks_tree_module_css_default.treeMeta,
								children: workflowMeta(node)
							})]
						}),
						disclosure
					]
				}, node.id) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					"data-tasks-row": true,
					role: "treeitem",
					tabIndex: 0,
					"aria-level": depth + 1,
					"aria-label": agentAccessibleLabel(node),
					"data-tree-node": node.id,
					"data-tree-expandable": children.length > 0 ? "true" : void 0,
					"aria-expanded": children.length === 0 ? void 0 : !collapsed,
					"aria-current": node.current ? "true" : void 0,
					className: clsx(tasks_tree_module_css_default.treeRow, node.current && tasks_tree_module_css_default.treeRowActive, (node.state === "done" || node.state === "error") && !node.current && tasks_tree_module_css_default.treeRowSettled),
					onClick: (event) => {
						onNodeInfo(node, event.currentTarget);
					},
					onKeyDown: (event) => {
						activateOnKey(event, () => {
							onNodeInfo(node, event.currentTarget);
						});
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.StateDot, {
							className: tasks_tree_module_css_default.treeDot,
							state: nodeDotState(node.state),
							size: 6
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: tasks_tree_module_css_default.treeGlyph,
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgentGlyph, { node })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: tasks_tree_module_css_default.treeContent,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: tasks_tree_module_css_default.treeTitle,
									title: node.label,
									children: [
										node.label,
										chip !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: tasks_tree_module_css_default.treeChip,
											children: chip
										}),
										AgentCardBadges !== void 0 && badgeSessionId !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AgentCardBadges, { sessionId: badgeSessionId }) : null
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: tasks_tree_module_css_default.treeMeta,
									children: chip === void 0 ? agentMeta(node) : stateLabel(node.state)
								}),
								model !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: clsx(tasks_tree_module_css_default.treeMeta, tasks_tree_module_css_default.modelText),
									title: model.route,
									"data-model": true,
									children: model.route
								}),
								node.state === "running" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LiveLine, { live: node.live }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TaskLine, {
									tasks: node.tasks,
									onOpenTask
								})
							]
						}),
						disclosure
					]
				}, node.id));
			};
			const roots = childrenOf.get("") ?? [];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: graph_canvas_module_css_default.graphView,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: bodyRef,
					className: tasks_tree_module_css_default.treeView,
					role: "tree",
					"aria-label": t("subagent"),
					onKeyDown: onTreeKeyDown,
					children: [loading === true && roots.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
						kind: "loading",
						tone: "page",
						children: t("loading")
					}), roots.map((root) => renderNode(root, 0, false))]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: task_card_module_css_default.controls,
					"data-graph-controls": true,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ViewModeToggle, {
							mode,
							onModeChange
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FoldToggleButton, {
							folded,
							onToggleFold
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
							variant: "ghost",
							size: "sm",
							className: task_card_module_css_default.controlText,
							"aria-label": t("tasksTreeCollapseAll"),
							title: t("tasksTreeCollapseAll"),
							onClick: onCollapseAll,
							children: t("tasksTreeCollapseAll")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
							variant: "ghost",
							size: "sm",
							className: task_card_module_css_default.controlText,
							"aria-label": t("tasksTreeExpandAll"),
							title: t("tasksTreeExpandAll"),
							onClick: onExpandAll,
							children: t("tasksTreeExpandAll")
						})
					]
				})]
			});
		}
		// src/client/tree-page.tsx
		/**
		* Standalone Subagent tree / topology page for the official right Sidebar.
		* Adapted from dsh-better-sidebar's Tasks view (MIT, Copyright (c) 2026 dsh-external);
		* stripped of the body-mounted workbench, global observers, keepMounted retention,
		* private window hosts and jobs/task-editor windows.
		*/
		const POLL_MS = 3e3;
		const LIVE_ENDPOINT = "/miemie-subagentsidebar/live";
		const VIEW_MODE_KEY = "miemie-subagentsidebar:viewMode";
		const NO_LIVE = {};
		const NO_RUNS = [];
		function sameSummary(left, right) {
			if (left === right) return true;
			if (left === void 0 || right === void 0) return false;
			if (left.running !== right.running || left.preparing !== right.preparing || left.runningDetail !== right.runningDetail || left.counts.length !== right.counts.length) return false;
			return left.counts.every((entry, index) => {
				const other = right.counts[index];
				return entry.kind === other.kind && entry.count === other.count;
			});
		}
		function sameLiveView(left, right) {
			if (left === right) return true;
			if (left === void 0 || right === void 0) return false;
			return left.running === right.running && left.text === right.text && left.lastEventTime === right.lastEventTime && sameSummary(left.summary, right.summary);
		}
		function sameLive(left, right) {
			if (left === right) return true;
			const keys = Object.keys(left);
			if (keys.length !== Object.keys(right).length) return false;
			return keys.every((key) => Object.hasOwn(right, key) && sameLiveView(left[key], right[key]));
		}
		function subagentChatAddress(address) {
			const query = new URLSearchParams({
				parent: address.parentSessionId,
				mode: address.mode
			});
			return `dsh-resource://subagentchat/session/${encodeURIComponent(address.childSessionId)}?${query.toString()}`;
		}
		function readStoredMode() {
			try {
				return window.localStorage.getItem(VIEW_MODE_KEY) === "tree" ? "tree" : "graph";
			} catch {
				return "graph";
			}
		}
		function formatDuration(ms) {
			const totalSeconds = Math.max(0, Math.round(ms / 1e3));
			const minutes = Math.floor(totalSeconds / 60);
			const seconds = totalSeconds % 60;
			return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
		}
		function TreePage(props) {
			const ctx = props.__ctx;
			useLocaleRevision();
			const pageRef = (0, react.useRef)(null);
			const [inView, setInView] = (0, react.useState)(true);
			(0, react.useEffect)(() => {
				const element = pageRef.current;
				if (element === null || typeof IntersectionObserver === "undefined") return void 0;
				const observer = new IntersectionObserver((entries) => {
					const entry = entries[entries.length - 1];
					if (entry !== void 0) setInView(entry.isIntersecting);
				});
				observer.observe(element);
				return () => {
					observer.disconnect();
				};
			}, []);
			const active = inView && props.visible !== false;
			const sessions = ctx.sessions;
			const list = (0, react.useSyncExternalStore)((0, react.useMemo)(() => (callback) => sessions.list.subscribe(callback), [sessions]), (0, react.useCallback)(() => sessions.list.getSnapshot(), [sessions]));
			const byId = list.byId;
			const sessionId = props.sessionId ?? ctx.sidebarRight?.mounted?.getSnapshot() ?? "";
			const catalogs = (0, react.useMemo)(() => subagentCatalogs(list.projectionsBySession), [list.projectionsBySession]);
			const metrics = (0, react.useMemo)(() => sessionMetrics(list.projectionsBySession), [list.projectionsBySession]);
			const rootId = (0, react.useMemo)(() => sessionId === "" ? void 0 : rootAncestor(byId, sessionId), [byId, sessionId]);
			const rootSummary = rootId === void 0 ? void 0 : byId[rootId];
			const [refreshTick, setRefreshTick] = (0, react.useState)(0);
			const [live, setLive] = (0, react.useState)(NO_LIVE);
			const publishedLive = (0, react.useRef)(NO_LIVE);
			(0, react.useEffect)(() => {
				publishedLive.current = NO_LIVE;
				setLive(NO_LIVE);
			}, [rootId]);
			(0, react.useEffect)(() => {
				if (rootId === void 0 || !active) return void 0;
				let cancelled = false;
				let timer;
				let controller;
				const poll = async () => {
					if (cancelled) return;
					controller = new AbortController();
					try {
						const response = await fetch(`${LIVE_ENDPOINT}?rootSessionId=${encodeURIComponent(rootId)}`, {
							method: "GET",
							cache: "no-store",
							signal: controller.signal
						});
						if (response.ok) {
							const next = (await response.json()).live ?? {};
							if (!cancelled && !sameLive(publishedLive.current, next)) {
								publishedLive.current = next;
								setLive(next);
							}
						}
					} catch {}
					if (!cancelled) timer = setTimeout(() => {
						poll();
					}, POLL_MS);
				};
				poll();
				return () => {
					cancelled = true;
					if (timer !== void 0) clearTimeout(timer);
					controller?.abort();
				};
			}, [
				rootId,
				active,
				refreshTick
			]);
			const [modeOverride, setModeOverrideState] = (0, react.useState)(void 0);
			const mode = modeOverride ?? readStoredMode();
			const setModeOverride = (0, react.useCallback)((next) => {
				setModeOverrideState(next);
				try {
					window.localStorage.setItem(VIEW_MODE_KEY, next);
				} catch {}
			}, []);
			const [foldOverride, setFoldOverride] = (0, react.useState)(void 0);
			const folded = foldOverride ?? true;
			const [foldedIds, setFoldedIds] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [expandedGroups, setExpandedGroups] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [collapsedIds, setCollapsedIds] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			(0, react.useEffect)(() => {
				setFoldedIds(/* @__PURE__ */ new Set());
				setExpandedGroups(/* @__PURE__ */ new Set());
				setCollapsedIds(/* @__PURE__ */ new Set());
			}, [rootId]);
			const model = (0, react.useMemo)(() => rootId === void 0 || sessionId === "" ? [] : buildTasksModel({
				byId,
				catalogs,
				rootId,
				currentSessionId: sessionId,
				live,
				metrics,
				projections: list.projectionsBySession,
				runs: NO_RUNS,
				teamMembers: [],
				teamTasks: [],
				folded,
				autoFoldSettled: true,
				autoFoldBranches: true,
				autoFoldIdle: true,
				foldedIds,
				expandedGroups
			}), [
				byId,
				catalogs,
				rootId,
				sessionId,
				live,
				metrics,
				list.projectionsBySession,
				folded,
				foldedIds,
				expandedGroups
			]);
			const [popover, setPopover] = (0, react.useState)(null);
			const closePopover = (0, react.useCallback)(() => {
				setPopover(null);
			}, []);
			(0, react.useEffect)(() => {
				if (popover !== null && !model.some((node) => node.id === popover.nodeId)) setPopover(null);
			}, [popover, model]);
			const openConversation = (0, react.useCallback)((target) => {
				const workspace = ctx.get("uiWorkspace");
				if (typeof workspace?.openSession === "function") {
					workspace.openSession(target);
					return;
				}
				try {
					const sessionsFace = sessions;
					if (typeof target === "string") sessionsFace.open?.(target);
				} catch {}
			}, [ctx, sessions]);
			const openChild = (0, react.useCallback)((address, place = "right") => {
				setPopover(null);
				if (place !== "main") try {
					const right = ctx.sidebarRight ?? ctx.get("sidebarRight");
					if (typeof right?.openResource === "function") {
						right.openResource(subagentChatAddress(address), {
							kind: "subagentchat",
							...place === "side" ? { preferNewPane: true } : {}
						});
						return;
					}
				} catch {}
				try {
					openConversation(address);
				} catch {}
			}, [ctx, openConversation]);
			const jumpToNode = (0, react.useCallback)((node, place) => {
				if (node.childAddress !== void 0) openChild(node.childAddress, place);
				else if (rootId !== void 0) {
					setPopover(null);
					try {
						openConversation(rootId);
					} catch {}
				}
			}, [
				openChild,
				openConversation,
				rootId
			]);
			const refresh = (0, react.useCallback)((parentSessionId) => {
				sessions.refreshProjections?.(parentSessionId);
				setRefreshTick((tick) => tick + 1);
			}, [sessions]);
			const onNodeInfo = (0, react.useCallback)((node, anchor) => {
				const box = pageRef.current?.getBoundingClientRect();
				const rect = anchor.getBoundingClientRect();
				const baseLeft = box === void 0 ? 12 : rect.left - box.left;
				const baseTop = box === void 0 ? 44 : rect.bottom - box.top + 6;
				const width = box?.width ?? 300;
				const height = box?.height ?? 600;
				setPopover((current) => {
					if (current?.nodeId === node.id) return null;
					return {
						nodeId: node.id,
						left: Math.max(8, Math.min(baseLeft - 40, width - 272)),
						top: Math.max(40, Math.min(baseTop, height - 210))
					};
				});
			}, []);
			const onWorkflowInfo = (0, react.useCallback)(() => {}, []);
			const onOpenTask = (0, react.useCallback)(() => {}, []);
			const toggleCollapse = (0, react.useCallback)((nodeId) => {
				setCollapsedIds((current) => {
					const next = new Set(current);
					if (!next.delete(nodeId)) next.add(nodeId);
					return next;
				});
			}, []);
			const collapseAllTree = (0, react.useCallback)(() => {
				const parents = /* @__PURE__ */ new Set();
				for (const node of model) if (node.parentId !== void 0) parents.add(node.parentId);
				setCollapsedIds(parents);
			}, [model]);
			const expandAllTree = (0, react.useCallback)(() => {
				setCollapsedIds(/* @__PURE__ */ new Set());
			}, []);
			const foldNode = (0, react.useCallback)((node) => {
				setFoldedIds((current) => {
					const next = new Set(current);
					next.add(node.id);
					return next;
				});
			}, []);
			const expandGroup = (0, react.useCallback)((node) => {
				setExpandedGroups((current) => {
					const next = new Set(current);
					next.add(node.id);
					return next;
				});
				setFoldedIds((current) => {
					if (!node.memberIds.some((id) => current.has(id))) return current;
					const next = new Set(current);
					for (const id of node.memberIds) next.delete(id);
					return next;
				});
			}, []);
			const toggleFold = (0, react.useCallback)(() => {
				if (!folded) setExpandedGroups((current) => current.size === 0 ? current : /* @__PURE__ */ new Set());
				setFoldOverride(!folded);
			}, [folded]);
			const totals = (0, react.useMemo)(() => rootId === void 0 ? {
				count: 0,
				runningCount: 0
			} : countSubagentDescendants(byId, rootId), [byId, rootId]);
			const failedParents = (0, react.useMemo)(() => Object.entries(catalogs).filter(([, catalog]) => catalog?.state === "error").map(([parent]) => parent), [catalogs]);
			const summaryBackedLoading = rootId !== void 0 && (catalogs[rootId] === void 0 || catalogs[rootId]?.state === "ready" && catalogs[rootId]?.entries.length === 0) && Object.values(byId).some((summary) => summary.origin === "subagent" && summary.parentId === rootId && !isSideThreadSummary(summary));
			const readyEmpty = rootId !== void 0 && catalogs[rootId]?.state === "ready" && catalogs[rootId]?.entries.length === 0 && !Object.values(byId).some((summary) => summary.origin === "subagent" && summary.parentId === rootId && !isSideThreadSummary(summary));
			const countLabel = totals.count === 0 ? void 0 : totals.runningCount > 0 ? t("subagentCountRunning", {
				count: totals.count,
				running: totals.runningCount
			}) : t("subagentCount", { count: totals.count });
			const openNode = popover === null ? void 0 : model.find((candidate) => candidate.id === popover.nodeId);
			const zh = isZh();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: page_module_css_default.page,
				ref: pageRef,
				"data-miemie-subagent-tree": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: subagent_view_module_css_default.subagent,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: subagent_view_module_css_default.subagentHeader,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: subagent_view_module_css_default.subagentHeading,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: subagent_view_module_css_default.subagentTitle,
										children: t("subagent")
									}), rootSummary?.displayTitle !== void 0 && rootSummary.displayTitle !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: subagent_view_module_css_default.subagentSep,
										"aria-hidden": "true",
										children: "·"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: subagent_view_module_css_default.subagentSubject,
										title: rootSummary.displayTitle,
										children: rootSummary.displayTitle
									})] })]
								}),
								countLabel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: subagent_view_module_css_default.subagentCount,
									children: countLabel
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
									size: "sm",
									className: subagent_view_module_css_default.subagentRefresh,
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineRegular, { size: 14 }),
									label: t("refresh"),
									title: t("refresh"),
									disabled: rootId === void 0,
									onClick: () => {
										if (rootId !== void 0) refresh(rootId);
									}
								})
							]
						}),
						failedParents.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: subagent_view_module_css_default.subagentError,
							role: "alert",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("catalogLoadFailed", { count: failedParents.length }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ActionButton, {
								variant: "outline",
								size: "sm",
								className: subagent_view_module_css_default.subagentErrorRetry,
								onClick: () => {
									for (const parent of failedParents) refresh(parent);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives_client.IconRefreshOutlineRegular, { size: 14 }), t("retry")]
							})]
						}),
						readyEmpty && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notice, {
							kind: "empty",
							tone: "page",
							children: t("subagentEmpty")
						}),
						!readyEmpty && rootId !== void 0 && (mode === "graph" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TasksGraph, {
							nodes: model,
							folded,
							rootId,
							loading: summaryBackedLoading,
							onNodeInfo,
							onWorkflowInfo,
							onOpenTask,
							onToggleFold: toggleFold,
							onExpandGroup: expandGroup,
							onFoldNode: foldNode,
							mode,
							onModeChange: setModeOverride
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TasksTree, {
							visible: active,
							nodes: model,
							folded,
							collapsedIds,
							onToggleCollapse: toggleCollapse,
							onCollapseAll: collapseAllTree,
							onExpandAll: expandAllTree,
							loading: summaryBackedLoading,
							onNodeInfo,
							onWorkflowInfo,
							onOpenTask,
							onToggleFold: toggleFold,
							onExpandGroup: expandGroup,
							mode,
							onModeChange: setModeOverride
						}))
					]
				}), popover !== null && openNode !== void 0 && openNode.kind === "agent" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: page_module_css_default.popoverBackdrop,
					onClick: closePopover
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: page_module_css_default.popover,
					style: {
						top: popover.top,
						left: popover.left
					},
					role: "dialog",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: page_module_css_default.popTitle,
							children: openNode.label
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: page_module_css_default.popLine,
							children: [stateLabel(openNode.state), openNode.mode === "continuable" ? ` · ${t("subagentModeContinuable")}` : openNode.mode === "one-shot" ? ` · ${t("subagentModeOneShot")}` : ""]
						}),
						activityLine(openNode) !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: page_module_css_default.popLine,
							children: activityLine(openNode)
						}),
						openNode.model !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: page_module_css_default.popLine,
							children: [
								openNode.model.provider,
								"/",
								openNode.model.model,
								openNode.model.reasoningEffort ? ` · ${openNode.model.reasoningEffort}` : ""
							]
						}),
						openNode.metrics?.usage !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: page_module_css_default.popLine,
							children: ["Token: ", formatTokens(totalTokens(openNode.metrics.usage))]
						}),
						elapsedMs(openNode.metrics?.timing, Date.now()) !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: page_module_css_default.popLine,
							children: formatDuration(elapsedMs(openNode.metrics?.timing, Date.now()))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: page_module_css_default.popActions,
							children: openNode.childAddress !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
									variant: "outline",
									size: "sm",
									onClick: () => {
										jumpToNode(openNode, "right");
									},
									children: zh ? "右侧栏打开" : "Open in sidebar"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
									variant: "ghost",
									size: "sm",
									onClick: () => {
										jumpToNode(openNode, "side");
									},
									children: zh ? "分栏" : "Split pane"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
									variant: "ghost",
									size: "sm",
									onClick: () => {
										jumpToNode(openNode, "main");
									},
									children: zh ? "主区域" : "Main view"
								})
							] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
								variant: "outline",
								size: "sm",
								onClick: () => {
									jumpToNode(openNode, "main");
								},
								children: zh ? "主区域打开" : "Open in main view"
							})
						})
					]
				})] })]
			});
		}
		// src/client/index.tsx
		const name = "dsh-miemie-subagentsidebar";
		const NS = "miemie-subagentsidebar";
		const TAB_IMPL_ID = "dsh-miemie-subagentsidebar";
		const TAB_KIND = "miemie-subagent-tree";
		const inject = [
			"slots",
			"locale",
			"sessions",
			"sidebarRight",
			"sidebarRightTabs"
		];
		function TreeIcon(props) {
			const size = props?.size ?? 16;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				className: props?.className,
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "3",
						y: "4",
						width: "6",
						height: "5",
						rx: "1.5",
						stroke: "currentColor",
						strokeWidth: "1.8"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "15",
						y: "10",
						width: "6",
						height: "5",
						rx: "1.5",
						stroke: "currentColor",
						strokeWidth: "1.8"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "15",
						y: "18",
						width: "6",
						height: "4",
						rx: "1.2",
						stroke: "currentColor",
						strokeWidth: "1.6"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M9 6.5h2.5a2 2 0 0 1 2 2v3.5a2 2 0 0 0 2 2H15M13.5 12h1.5",
						stroke: "currentColor",
						strokeWidth: "1.6",
						strokeLinecap: "round"
					})
				]
			});
		}
		function apply(ctx) {
			ctx.effect(() => {
				const dispose = ctx.locale.register(NS, {
					zh,
					en
				});
				attachLocale({
					getSnapshot: () => ctx.locale.getSnapshot(),
					subscribe: (listener) => ctx.locale.subscribe(listener),
					bind: (ns) => ctx.locale.bind(ns)
				});
				return () => {
					attachLocale(void 0);
					if (typeof dispose === "function") dispose();
				};
			}, `${name}: locale`);
			ctx.effect(() => {
				if (typeof document === "undefined" || document.head === null) return void 0;
				const tag = document.createElement("style");
				tag.setAttribute("data-miemie-subagentsidebar", "styles");
				tag.textContent = allStyles;
				document.head.appendChild(tag);
				return () => {
					tag.remove();
				};
			}, `${name}: styles`);
			ctx.inject(["sidebarRightTabs"], (scope) => {
				scope.effect(() => {
					const tabs = scope.sidebarRightTabs;
					if (tabs === void 0) return void 0;
					const t = ctx.locale.bind(NS);
					return tabs.register({
						id: TAB_IMPL_ID,
						kind: TAB_KIND,
						priority: "extension",
						title: () => t("panel.title"),
						guide: [{
							id: "subagent-tree",
							order: 14,
							title: () => t("panel.title"),
							description: () => t("panel.description"),
							icon: TreeIcon
						}]
					});
				}, `${name}: right-sidebar tab type`);
			});
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: TAB_IMPL_ID,
				locale: NS
			}, ((props) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TreePage, {
				...props,
				__ctx: ctx
			})))), `${name}: right-sidebar tab body`);
		}
		exports.NS = NS;
		exports.TAB_IMPL_ID = TAB_IMPL_ID;
		exports.TAB_KIND = TAB_KIND;
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});
