import { getDay, tracks, type ScheduleSession } from '~/data/schedule'
import { getSpeaker } from '~/data/speakers'

/** The props a HighlightCard needs, derived from one schedule session. */
export type SessionCard = {
  id: string
  trackName: string
  title: string
  speakerName: string
  speakerCompany: string
  startTime: string
  endTime: string
  day: string
  bgColor: string
  details: string
}

export const toSessionCard = (session: ScheduleSession): SessionCard => {
  const speaker = getSpeaker(session.speaker)
  const track = tracks[session.track]

  return {
    id: session.id,
    trackName: track.label,
    title: session.title,
    speakerName: speaker?.name ?? session.speaker,
    speakerCompany: speaker?.company ?? '',
    startTime: session.startTime,
    endTime: session.endTime,
    day: getDay(session.day).label,
    bgColor: track.color,
    details: session.details,
  }
}
