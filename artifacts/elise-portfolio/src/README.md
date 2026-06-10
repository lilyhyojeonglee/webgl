# EliseAI Design Engineer Portfolio

## Project Overview
This is a standalone, interview-ready portfolio page built as a demonstration of frontend craft for EliseAI. It features an interactive, physics-based "AI Workflow Orb" 3D scene built with `@react-three/fiber` to visualize how an AI agent coordinates housing and healthcare workflows. 

## The 60-Second Explanation
I built this page to demonstrate that I can translate abstract product concepts (like "AI workflow coordination") into tangible, high-fidelity interactive experiences. The hero section isn't just an animation; it's a structural metaphor for the product itself.

**Technical Choices:**
- **Three.js + React Three Fiber**: For a truly premium, hardware-accelerated 3D scene that feels native to the browser.
- **Framer Motion**: For buttery smooth HTML-layer transitions (InfoCard reveals, scroll animations) that match the quality of the WebGL layer.
- **Tailwind CSS + CSS Variables**: For a strict, maintainable dark-mode-first design system.
- **Accessibility**: Includes a `usePrefersReducedMotion` hook that freezes the 3D scene automatically for users with vestibular disorders.

## What I Learned
- **Reconciling React State with WebGL**: Passing state back and forth between the HTML layer and the 3D canvas without causing performance-killing re-renders requires careful use of refs and `useFrame`.
- **Three.js Performance**: Leveraging `<Line>` and simple geometries without over-relying on heavy post-processing keeps the frame rate high even on less powerful devices.
- **Spatial UI Design**: Designing an interface that overlays a 3D scene requires a different approach to z-indexing and layout anchoring than standard 2D web design.

## Potential Follow-Up Questions
1. How would you optimize the Three.js scene if we needed to render 100 workflow nodes instead of 6?
2. How does the `usePrefersReducedMotion` hook work under the hood, and why is it important here?
3. If this were a real dashboard, how would you connect the `activeNodeId` to a routing system?
4. What are the trade-offs of using `@react-three/fiber` versus raw Three.js?
5. How would you implement a fallback for devices that don't support WebGL?
6. Can you explain the strategy used to animate the node colors on hover?

## Extension Suggestions
- **GSAP ScrollTrigger**: We could tie the camera position or the orb's rotation directly to the user's scroll position for a more narrative, scrollytelling experience.
- **Custom Shaders**: Replace the `MeshStandardMaterial` with a custom GLSL shader to give the central AI orb a more organic, plasma-like, procedural texture.
- **Post-Processing**: Add `@react-three/postprocessing` for true Unreal Engine-style bloom and chromatic aberration on the emissive materials.