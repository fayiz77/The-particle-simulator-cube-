# 🧠 Core Rendering Architecture

Project Cube is built around a GPU-optimized particle rendering pipeline using **React Three Fiber** and **Three.js**.

Unlike traditional 3D scenes where every object is rendered as an independent mesh, Project Cube uses **InstancedMesh** to render thousands of particles through a single GPU draw call, significantly improving rendering performance.

### Rendering Pipeline

```text
React Application
        │
        ▼
React Three Fiber
        │
        ▼
Three.js Scene
        │
        ▼
Camera + Lighting
        │
        ▼
Particle Generation
        │
        ▼
Instanced Mesh Rendering
        │
        ▼
Animation System
        │
        ▼
Post Processing (Bloom)
        │
        ▼
GPU Rendering (WebGL)
```

### Core Logic

The particle system follows these steps:

1. Generate thousands of particle instances.
2. Assign each particle a position in 3D space.
3. Compute target positions to form the cube.
4. Smoothly interpolate (`lerp`) particles toward their targets.
5. Update transformation matrices every animation frame.
6. Render all particles using GPU instancing.
7. Apply post-processing effects such as Bloom for enhanced visual quality.

This architecture enables smooth rendering of **20,000+ particles** while maintaining real-time performance.

---

## Why Instanced Rendering?

Instead of rendering 20,000 independent meshes:

```
Mesh
Mesh
Mesh
Mesh
...
20,000 Draw Calls
```

Project Cube renders:

```
One Instanced Mesh
        │
20,000 Transform Matrices
        │
Single GPU Draw Call
```

This drastically reduces CPU overhead and allows the GPU to efficiently render thousands of particles.

---

## Animation Strategy

Each animation frame follows this workflow:

```text
Frame Start
      │
      ▼
Calculate Target Positions
      │
      ▼
Interpolate Particle Positions
      │
      ▼
Update Instance Matrices
      │
      ▼
Render Scene
      │
      ▼
Apply Bloom
      │
      ▼
Display Frame
```