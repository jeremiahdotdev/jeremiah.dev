import { groq } from 'next-sanity'

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  title,
  description,
  dictionary {
    ...,
    navigation[] {
      id,
      heading,
      "icon": icon.asset->url
    }
  }
}`

export const careerEmployersQuery = groq`*[_type == "careerEmployer"] | order(orderRank asc, name asc) {
  name,
  website,
  location,
  icon{asset->{url}},
  roles[] {
    title,
    employmentType,
    startDate,
    endDate,
    summary,
    description,
    skills[]->{
      title,
      subtitle,
      tooltip,
      icon{asset->{url}},
      href
    }
  }
}`

export const academicRecordQuery = groq`*[_type == "academicRecord"][0]{
  degree,
  institution,
  location,
  startDate,
  endDate,
  description,
  focuses[] {
    _key,
    type,
    name,
    gpa,
    icon{asset->{url}},
    description
  },
  commendations[] {
    label,
    focusKey,
    title,
    subtitle,
    tooltip,
    dates,
    iconKey,
    link
  }
}`
