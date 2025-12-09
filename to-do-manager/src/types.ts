export enum Status {
  TODO = 'to-do',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
}

export interface Task {
  id: string
  title: string
  status: Status
  createdAt: number
}

export type Filter = 'all' | Status
