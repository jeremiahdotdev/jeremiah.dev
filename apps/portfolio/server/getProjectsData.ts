import publicProjects from './public-projects.json';
import { GetGitHubProjects } from './gateway/github';
import { parseProjects } from './service/parseProjects';
import { unstable_cache } from 'next/cache';

const getCachedGitHubProjects = unstable_cache(
  async () => {
    const data = await GetGitHubProjects()
    if (!data.dateUpdated) throw new Error("GitHub projects are unavailable.")
    return parseProjects(data.value)
  },
  ['github-projects-parsed'],
  { revalidate: 3600 }
)

export async function getProjectsData() { 
  try {
    return await getCachedGitHubProjects()
  } catch (error) {
    console.error('Unable to load project data.', error)
    return parseProjects(publicProjects)
  }
}
