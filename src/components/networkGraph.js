// import React, { useRef, useEffect, useContext, useState } from "react"
// import PropTypes from "prop-types"
// import ForceGraph2D from "react-force-graph-2d"
// import styled from "styled-components"
// import Context from "../context"
// import { lightTheme, darkTheme } from "../styles/theme"

// const GraphContainer = styled.div`
//   width: 100%;
//   height: 500px;
//   border-radius: ${({ theme }) => theme.borderRadius};
//   overflow: hidden;
//   background: ${({ theme }) => theme.colors.tertiary};

//   @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
//     height: 600px;
//   }
// `

// const NetworkGraph = ({ data, onNodeClick }) => {
//   const { darkMode } = useContext(Context).state
//   const graphRef = useRef()
//   const containerRef = useRef()
//   const [dimensions, setDimensions] = useState({ width: 800, height: 500 })

//   // Handle responsive sizing
//   useEffect(() => {
//     const updateDimensions = () => {
//       if (containerRef.current) {
//         const width = containerRef.current.offsetWidth
//         const height = window.innerWidth >= 992 ? 600 : 500
//         setDimensions({ width, height })
//       }
//     }

//     updateDimensions()
//     window.addEventListener('resize', updateDimensions)
//     return () => window.removeEventListener('resize', updateDimensions)
//   }, [])

//   // Theme colors
//   const theme = darkMode ? darkTheme : lightTheme

//   // Custom node rendering
//   const nodeCanvasObject = (node, ctx, globalScale) => {
//     const label = node.name
//     const fontSize = 12 / globalScale
//     const isSkill = node.type === 'skill'

//     // Node circle
//     ctx.beginPath()
//     ctx.arc(node.x, node.y, isSkill ? 8 : 6, 0, 2 * Math.PI)
//     ctx.fillStyle = isSkill ? theme.colors.primary : theme.colors.secondary
//     ctx.fill()

//     // Node label
//     ctx.font = `${fontSize}px ${theme.fonts.primary}`
//     ctx.textAlign = 'center'
//     ctx.textBaseline = 'middle'
//     ctx.fillStyle = theme.colors.text
//     ctx.fillText(label, node.x, node.y + (isSkill ? 15 : 12))
//   }

//   return (
//     <GraphContainer ref={containerRef}>
//       {typeof window !== 'undefined' && (
//         <ForceGraph2D
//           ref={graphRef}
//           graphData={data}
//           width={dimensions.width}
//           height={dimensions.height}
//           nodeCanvasObject={nodeCanvasObject}
//           nodePointerAreaPaint={(node, color, ctx) => {
//             ctx.fillStyle = color
//             const isSkill = node.type === 'skill'
//             ctx.beginPath()
//             ctx.arc(node.x, node.y, isSkill ? 8 : 6, 0, 2 * Math.PI)
//             ctx.fill()
//           }}
//           onNodeClick={(node) => {
//             if (node.type === 'project') {
//               onNodeClick(node.data)
//             }
//           }}
//           linkColor={() => theme.colors.subtext}
//           linkWidth={1}
//           backgroundColor={theme.colors.tertiary}
//           cooldownTicks={100}
//           onEngineStop={() => graphRef.current && graphRef.current.zoomToFit(400)}
//         />
//       )}
//     </GraphContainer>
//   )
// }

// NetworkGraph.propTypes = {
//   data: PropTypes.shape({
//     nodes: PropTypes.array.isRequired,
//     links: PropTypes.array.isRequired,
//   }).isRequired,
//   onNodeClick: PropTypes.func.isRequired,
// }

// export default NetworkGraph
