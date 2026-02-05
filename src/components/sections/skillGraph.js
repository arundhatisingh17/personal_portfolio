// import React, { useState, useRef, useMemo } from "react"
// import PropTypes from "prop-types"
// import styled from "styled-components"
// import { motion } from "framer-motion"
// import { useOnScreen } from "../../hooks"
// import ContentWrapper from "../../styles/contentWrapper"
// import NetworkGraph from "../networkGraph"
// import ProjectModal from "../projectModal"
// import { createGraphData } from "../../utils/graphDataTransformer"

// const StyledSection = styled.section`
//   width: 100%;
//   height: auto;
//   background: ${({ theme }) => theme.colors.background};
//   margin-top: 16rem;
// `

// const StyledContentWrapper = styled(ContentWrapper)`
//   && {
//     width: 100%;
//     height: 100%;
//     display: flex;
//     flex-direction: column;
//     justify-content: center;
//   }
// `

// const SectionTitle = styled.h3`
//   margin-bottom: 2rem;
//   font-size: 2rem;

//   @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
//     font-size: 2.5rem;
//   }
// `

// const Description = styled.p`
//   margin-bottom: 2rem;
//   color: ${({ theme }) => theme.colors.subtext};
//   line-height: 1.6;
// `

// const SkillGraph = ({ content }) => {
//   const projects = content.slice(1) // Remove section details
//   const [selectedProject, setSelectedProject] = useState(null)

//   // Transform project data into graph structure
//   const graphData = useMemo(() => createGraphData(projects), [projects])

//   // Animation setup
//   const tRef = useRef()
//   const tOnScreen = useOnScreen(tRef)
//   const tVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0 },
//   }

//   const handleNodeClick = (projectData) => {
//     setSelectedProject(projectData)
//   }

//   const handleCloseModal = () => {
//     setSelectedProject(null)
//   }

//   return (
//     <StyledSection id="skill-graph">
//       <StyledContentWrapper>
//         <motion.div
//           ref={tRef}
//           variants={tVariants}
//           animate={tOnScreen ? "visible" : "hidden"}
//         >
//           <SectionTitle>Skills & Projects Network</SectionTitle>
//           <Description>
//             Explore the connections between my skills and projects.
//             Click on any project node to view details.
//           </Description>
//         </motion.div>

//         <NetworkGraph
//           data={graphData}
//           onNodeClick={handleNodeClick}
//         />
//       </StyledContentWrapper>

//       {selectedProject && (
//         <ProjectModal
//           project={selectedProject}
//           onClose={handleCloseModal}
//         />
//       )}
//     </StyledSection>
//   )
// }

// SkillGraph.propTypes = {
//   content: PropTypes.arrayOf(
//     PropTypes.shape({
//       node: PropTypes.shape({
//         body: PropTypes.string.isRequired,
//         frontmatter: PropTypes.object.isRequired,
//       }).isRequired,
//     }).isRequired
//   ).isRequired,
// }

// export default SkillGraph
