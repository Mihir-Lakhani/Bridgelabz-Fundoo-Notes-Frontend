/*
 * Sends note requests to the backend.
 * The shared API helper sends these HTTP requests.
 */
import { api } from './api'

export const getNotes = (search = '') => api(`/api/notes${search ? `?search=${encodeURIComponent(search)}` : ''}`)
export const createNote = (data) => api('/api/notes', { method: 'POST', body: JSON.stringify(data) })
export const updateNote = (id, data) => api(`/api/notes/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const trashNote = (id) => api(`/api/notes/${id}`, { method: 'DELETE' })
export const getTrash = () => api('/api/notes/trash')
export const deleteForever = (id) => api(`/api/notes/${id}/permanent`, { method: 'DELETE' })
// Send the new reminder time to the backend.
export const setReminder = (id, reminderAt) => api(`/api/notes/${id}/reminder`, {
  method: 'PUT', body: JSON.stringify({ reminderAt }),
})
export const clearReminder = (id) => api(`/api/notes/${id}/reminder`, { method: 'DELETE' })
export const importNotes = (file) => {
  const body = new FormData()
  body.append('file', file)
  return api('/api/notes/import', { method: 'POST', body })
}
// Download the notes as a CSV file.
export const exportNotes = () => api('/api/notes/export', { responseType: 'blob' })
export const setNoteState = (id, state, enabled) => api(`/api/notes/${id}/${state}`, {
  method: 'PATCH', body: JSON.stringify({ enabled }),
})
