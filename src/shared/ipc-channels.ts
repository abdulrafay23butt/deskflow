// IPC channel names: think of these as your API "routes".
// Keeping them in one place avoids typos like 'task:list' vs 'tasks:list'.

export const IPC = {
  // Request/response (renderer asks → main answers) using invoke/handle
  TASKS_LIST: 'tasks:list',
  TASKS_CREATE: 'tasks:create',
  TASKS_UPDATE_STATUS: 'tasks:update-status',
  TASKS_DELETE: 'tasks:delete',
  APP_GET_INFO: 'app:get-info',
  APP_OPEN_DATA_FOLDER: 'app:open-data-folder',

  // Push events (main → renderer, no request needed) using webContents.send
  SYSTEM_STATS: 'system:stats'
} as const
