/*
 * Sends label requests to the backend.
 * The shared API helper sends these HTTP requests.
 */
import { api } from './api'

// Send label requests through the shared API helper.
export const getLabels = () => api('/api/labels')
export const createLabel = (name) => api('/api/labels', { method: 'POST', body: JSON.stringify({ name }) })
export const deleteLabel = (id) => api(`/api/labels/${id}`, { method: 'DELETE' })
export const addLabelToNote = (noteId, labelId) => api(`/api/notes/${noteId}/labels/${labelId}`, { method: 'PUT' })
export const removeLabelFromNote = (noteId, labelId) => api(`/api/notes/${noteId}/labels/${labelId}`, { method: 'DELETE' })
