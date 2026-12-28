import { IPC } from '@shared/ipc-channels'
import { PageHeader } from '../components/layout/PageHeader'
import { Card } from '../components/ui/Card'
import { Icon } from '../components/ui/Icon'
import { useAppInfo } from '../hooks/useAppInfo'

const FLOW_STEPS = [
  [
    'Renderer',
    'React calls window.api.tasks.create({ title })',
    'src/renderer/src/hooks/useTasks.ts'
  ],
  ['Preload', "Turns it into ipcRenderer.invoke('tasks:create', input)", 'src/preload/index.ts'],
  ['Main · IPC', "ipcMain.handle('tasks:create') validates the input", 'src/main/ipc/tasks.ipc.ts'],
  [
    'Main · Service',
    'taskService.create() writes tasks.json to disk',
    'src/main/services/task.service.ts'
  ],
  [
    'Back to UI',
    'The returned Task resolves the await in React',
    'src/renderer/src/hooks/useTasks.ts'
  ]
]

export function AboutPage(): React.JSX.Element {
  const info = useAppInfo()

  return (
    <>
      <PageHeader title="About" subtitle="How this app is wired together" />

      <div className="two-col">
        <Card title="App info" flow={{ kind: 'invoke', channel: IPC.APP_GET_INFO }}>
          {info ? (
            <dl className="info-list">
              <dt>App</dt>
              <dd>
                {info.name} v{info.version}
              </dd>
              <dt>Platform</dt>
              <dd>
                {info.platform} ({info.arch})
              </dd>
              <dt>Electron</dt>
              <dd>{info.versions.electron}</dd>
              <dt>Chromium</dt>
              <dd>{info.versions.chrome}</dd>
              <dt>Node</dt>
              <dd>{info.versions.node}</dd>
              <dt>Data file</dt>
              <dd className="mono">{info.dataPath}</dd>
            </dl>
          ) : (
            <p className="empty">Loading…</p>
          )}
          <button className="button" onClick={() => window.api.app.openDataFolder()}>
            <Icon name="folder" size={16} /> Show data file
          </button>
        </Card>

        <Card title="What happens when you add a task">
          <ol className="flow-steps">
            {FLOW_STEPS.map(([layer, text, file]) => (
              <li key={layer}>
                <span className="flow-layer">{layer}</span>
                <span>{text}</span>
                <code className="flow-file">{file}</code>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  )
}
