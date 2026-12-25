import { rawCss as graphCanvasCss } from './views/graph-canvas.module.css'
import { rawCss as taskCardCss } from './views/task-card.module.css'
import { rawCss as tasksCanvasCss } from './views/tasks-canvas.module.css'
import { rawCss as tasksTreeCss } from './views/tasks-tree.module.css'
import { rawCss as legacyViewCss } from './views/subagent-view.module.css'
import { rawCss as controlsCss } from './views/controls.module.css'
import { rawCss as pageCss } from './views/page.module.css'

export const allStyles = [
  graphCanvasCss,
  taskCardCss,
  tasksCanvasCss,
  tasksTreeCss,
  legacyViewCss,
  controlsCss,
  pageCss,
].join('\n')
