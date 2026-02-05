// import React, { useEffect, useContext } from "react"
// import PropTypes from "prop-types"
// import styled from "styled-components"
// import { motion, AnimatePresence } from "framer-motion"
// import { MDXRenderer } from "gatsby-plugin-mdx"
// import Img from "gatsby-image"
// import { createPortal } from "react-dom"
// import Context from "../context"
// import Underlining from "../styles/underlining"
// import Icon from "./icons"
// import { lightTheme, darkTheme } from "../styles/theme"

// const Overlay = styled(motion.div)`
//   position: fixed;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background: rgba(0, 0, 0, 0.7);
//   z-index: 9999;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 1rem;
// `

// const ModalContent = styled(motion.div)`
//   background: ${({ theme }) => theme.colors.background};
//   border-radius: ${({ theme }) => theme.borderRadius};
//   max-width: 800px;
//   max-height: 90vh;
//   overflow-y: auto;
//   position: relative;
//   padding: 2rem;

//   @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
//     padding: 1.5rem;
//     max-height: 95vh;
//   }
// `

// const CloseButton = styled.button`
//   position: absolute;
//   top: 1rem;
//   right: 1rem;
//   background: none;
//   border: none;
//   font-size: 2rem;
//   cursor: pointer;
//   color: ${({ theme }) => theme.colors.text};
//   line-height: 1;
//   padding: 0.5rem;

//   &:hover {
//     color: ${({ theme }) => theme.colors.primary};
//   }
// `

// const ProjectImage = styled(Img)`
//   width: 100%;
//   border-radius: ${({ theme }) => theme.borderRadius};
//   margin-bottom: 1.5rem;
// `

// const ProjectTitle = styled.h2`
//   margin-bottom: 0.5rem;
//   font-size: 2rem;
// `

// const ProjectCategory = styled.div`
//   font-size: 0.875rem;
//   text-transform: uppercase;
//   letter-spacing: 1px;
//   margin-bottom: 1rem;
//   color: ${({ theme }) => theme.colors.subtext};
// `

// const ProjectDescription = styled.div`
//   margin-bottom: 1.5rem;
//   line-height: 1.6;
// `

// const Tags = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 1rem;
//   margin-bottom: 1.5rem;
// `

// const Links = styled.div`
//   display: flex;
//   gap: 2rem;

//   a {
//     svg {
//       width: 1.5rem;
//       height: 1.5rem;
//       transition: fill 0.3s;

//       &:hover {
//         fill: ${({ theme }) => theme.colors.primary};
//       }
//     }
//   }
// `

// const ProjectModal = ({ project, onClose }) => {
//   const { darkMode } = useContext(Context).state

//   // Close on ESC key
//   useEffect(() => {
//     const handleEscape = (e) => {
//       if (e.key === 'Escape') onClose()
//     }

//     document.addEventListener('keydown', handleEscape)
//     // Prevent body scroll when modal is open
//     document.body.style.overflow = 'hidden'

//     return () => {
//       document.removeEventListener('keydown', handleEscape)
//       document.body.style.overflow = 'unset'
//     }
//   }, [onClose])

//   if (!project) return null

//   const { frontmatter, body } = project

//   const modalContent = (
//     <AnimatePresence>
//       <Overlay
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <ModalContent
//           initial={{ scale: 0.9, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           exit={{ scale: 0.9, opacity: 0 }}
//           onClick={(e) => e.stopPropagation()}
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="modal-title"
//         >
//           <CloseButton onClick={onClose} aria-label="Close modal">
//             &times;
//           </CloseButton>

//           {frontmatter.screenshot && (
//             <ProjectImage
//               fluid={frontmatter.screenshot.childImageSharp.fluid}
//               alt={frontmatter.title}
//             />
//           )}

//           <ProjectCategory>
//             {frontmatter.emoji} {frontmatter.category}
//           </ProjectCategory>

//           <ProjectTitle id="modal-title">
//             {frontmatter.title}
//           </ProjectTitle>

//           <ProjectDescription>
//             <MDXRenderer>{body}</MDXRenderer>
//           </ProjectDescription>

//           <Tags>
//             {frontmatter.tags.map(tag => (
//               <Underlining key={tag} highlight>
//                 {tag}
//               </Underlining>
//             ))}
//           </Tags>

//           <Links>
//             {frontmatter.github && (
//               <a
//                 href={frontmatter.github}
//                 target="_blank"
//                 rel="nofollow noopener noreferrer"
//                 aria-label="GitHub Repository"
//               >
//                 <Icon
//                   name="github"
//                   color={darkMode ? darkTheme.colors.subtext : lightTheme.colors.subtext}
//                 />
//               </a>
//             )}
//             {frontmatter.external && (
//               <a
//                 href={frontmatter.external}
//                 target="_blank"
//                 rel="nofollow noopener noreferrer"
//                 aria-label="External Link"
//               >
//                 <Icon
//                   name="external"
//                   color={darkMode ? darkTheme.colors.subtext : lightTheme.colors.subtext}
//                 />
//               </a>
//             )}
//           </Links>
//         </ModalContent>
//       </Overlay>
//     </AnimatePresence>
//   )

//   // Render modal in portal at document body
//   return typeof document !== 'undefined'
//     ? createPortal(modalContent, document.body)
//     : null
// }

// ProjectModal.propTypes = {
//   project: PropTypes.shape({
//     frontmatter: PropTypes.object.isRequired,
//     body: PropTypes.string.isRequired,
//   }),
//   onClose: PropTypes.func.isRequired,
// }

// export default ProjectModal
