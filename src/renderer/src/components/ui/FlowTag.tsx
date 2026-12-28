// A small learning aid: shows which IPC channel a piece of UI gets its data from.
// "invoke" = UI asked the backend. "push" = backend sent it on its own.

export interface FlowTagProps {
  kind: 'invoke' | 'push'
  channel: string
}

export function FlowTag({ kind, channel }: FlowTagProps): React.JSX.Element {
  return (
    <span
      className={`flow-tag flow-tag--${kind}`}
      title={
        kind === 'push' ? 'Backend pushes this to the UI' : 'UI requests this from the backend'
      }
    >
      {kind === 'push' ? 'main → ui' : 'ui ⇄ main'} · <code>{channel}</code>
    </span>
  )
}
