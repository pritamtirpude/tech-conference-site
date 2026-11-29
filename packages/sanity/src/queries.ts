import { defineQuery } from 'groq'

// Each query must be a single static string so TypeGen can analyse it.
// After changing one, run `pnpm --filter studio typegen` to refresh its
// `<NAME>_RESULT` type in sanity.types.ts.

export const FEATURED_SPEAKERS_QUERY = defineQuery(`
 *[_type == "speaker" && featured == true] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    company,
    "talk": *[_type == "talk" && references(^._id)][0]{_id, title, description, 
    day,
    startTime,
    endTime,
    location,
    "track": track->{name, color}
    },
    avatar { asset, hotspot, crop, alt }
}
`)

export const GET_ALL_SPEAKERS_QUERY = defineQuery(`
 *[_type == "speaker"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    role,
    company,
    "talk": *[_type == "talk" && references(^._id)][0]{_id, title, description, 
    day,
    startTime,
    endTime,
    location,
    "track": track->{name, color}
    },
    avatar { asset, hotspot, crop, alt }
}
`)

export const CONFERENCE_QUERY = defineQuery(`
  *[_type == "conference"][0]{
    tagline, 
    startDate, 
    endDate, 
    location{venue, cityAbbreviation},
    "keynote": *[_type == "talk" && track->name == "Keynote"] | order(day asc, startTime asc)[0]{
      _id,
      title,
      description,
      day,
      startTime, 
      endTime,
      location, 
      "track": track->{name, color},
      speaker->{
        _id,
        name, 
        "slug": slug.current,
        role, 
        company, 
        avatar{asset, hotspot, crop, alt}}
    }
  }
`)

export const TRACKS_QUERY = defineQuery(`
  *[_type == "track" && name != "Keynote"] | order(_createdAt asc)
`)

export const ALL_SCHEDULES_QUERY = defineQuery(`
  *[_type == "talk"] | order(day asc, startTime asc) {
    _id,
    title,
    day,
    description,
    startTime,
    endTime,
    location,
    "speaker": speaker->{name, company, role},
    "track": track->{_id, name, color}
  }
`)

export const SCHEDULED_HIGHLIGHTS_QUERY =
  defineQuery(`*[_type == "talk" && highlighted == true]{
    title, 
    _id, 
    day, 
    description, 
    startTime, 
    endTime, 
    location,
    "speaker": speaker->{name,company,role},
   "track": track->{name, color}
 }`)
