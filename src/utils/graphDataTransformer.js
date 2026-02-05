/**
 * Extracts unique skills from all project tags
 * @param {Array} projects - Array of project nodes from GraphQL
 * @returns {Array} - Array of unique skill names
 */
export const extractSkillsFromProjects = projects => {
  const allTags = projects.reduce((acc, project) => {
    const tags = project.node.frontmatter.tags || []
    return [...acc, ...tags]
  }, [])

  return [...new Set(allTags)] // Remove duplicates
}

/**
 * Transforms project data into graph structure
 * @param {Array} projects - Array of project nodes from GraphQL
 * @returns {Object} - { nodes: [...], links: [...] }
 */
export const createGraphData = projects => {
  const skills = extractSkillsFromProjects(projects)

  // Create skill nodes
  const skillNodes = skills.map(skill => ({
    id: `skill-${skill}`,
    name: skill,
    type: "skill",
    group: 1,
  }))

  // Create project nodes
  const projectNodes = projects.map((project, index) => ({
    id: `project-${index}`,
    name: project.node.frontmatter.title,
    type: "project",
    group: 2,
    data: project.node, // Store full project data for modal
  }))

  // Create links (edges)
  const links = []
  projects.forEach((project, index) => {
    const tags = project.node.frontmatter.tags || []
    tags.forEach(tag => {
      links.push({
        source: `project-${index}`,
        target: `skill-${tag}`,
      })
    })
  })

  return {
    nodes: [...skillNodes, ...projectNodes],
    links,
  }
}
