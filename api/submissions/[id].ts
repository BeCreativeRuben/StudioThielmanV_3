import type { VercelRequest, VercelResponse } from '@vercel/node'
import { initializeDatabase, dbGet, dbRun } from '../../server/database/postgres.js'
import { requireAuth } from '../_utils/auth.js'
import {
  applyCors,
  clampString,
  isAllowedSubmissionStatus,
  parsePositiveIntId,
} from '../_utils/http.js'

let dbInitPromise: Promise<void> | null = null

async function ensureDb() {
  if (dbInitPromise) {
    return dbInitPromise
  }
  
  dbInitPromise = initializeDatabase().catch((error: any) => {
    console.error('Database initialization failed:', error)
    dbInitPromise = null
    throw error
  })
  
  return dbInitPromise
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  applyCors(req, res)
  if (req.method === 'OPTIONS') return res.status(204).end()

  try {
    await ensureDb()
  } catch (error) {
    console.error('Database initialization error:', error)
    return res.status(500).json({ error: 'Database initialization failed' })
  }

  const id = parsePositiveIntId(req.query.id)
  if (!id) {
    return res.status(400).json({ error: 'Invalid submission id' })
  }

  // Check authentication
  const user = requireAuth(req.headers.authorization, res)
  if (!user) return // Response already sent

  if (req.method === 'GET') {
    try {
      const submission = await dbGet('SELECT * FROM submissions WHERE id = ?', [id])

      if (!submission) {
        return res.status(404).json({ error: 'Submission not found' })
      }

      return res.json(submission)
    } catch (error: any) {
      console.error('Get submission error:', error)
      return res.status(500).json({ error: 'Failed to fetch submission' })
    }
  }

  if (req.method === 'PATCH') {
    try {
      const { status, notes, internalNotes } = req.body

      const updates: string[] = []
      const params: any[] = []

      if (status !== undefined && status !== null && status !== '') {
        if (!isAllowedSubmissionStatus(status)) {
          return res.status(400).json({ error: 'Invalid status' })
        }
        updates.push('status = ?')
        params.push(status)
      }

      if (notes !== undefined) {
        if (notes !== null && typeof notes !== 'string') {
          return res.status(400).json({ error: 'Invalid notes' })
        }
        updates.push('notes = ?')
        params.push(notes === null ? null : clampString(notes, 5000) ?? '')
      }

      if (internalNotes !== undefined) {
        if (internalNotes !== null && typeof internalNotes !== 'string') {
          return res.status(400).json({ error: 'Invalid internalNotes' })
        }
        updates.push('internalNotes = ?')
        params.push(internalNotes === null ? null : clampString(internalNotes, 5000) ?? '')
      }

      if (updates.length === 0) {
        return res.status(400).json({ error: 'No fields to update' })
      }

      params.push(id)

      await dbRun(
        `UPDATE submissions SET ${updates.join(', ')} WHERE id = ?`,
        params
      )

      const updated = await dbGet('SELECT * FROM submissions WHERE id = ?', [id])

      return res.json(updated)
    } catch (error: any) {
      console.error('Update submission error:', error)
      return res.status(500).json({ error: 'Failed to update submission' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
