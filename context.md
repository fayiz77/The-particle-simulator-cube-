Structure of the project :

project-cube/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   │
│   │   ├── Cube/
│   │   │      cube.jsx
│   │   │      ParticleSwarm.jsx
│   │   │      CubeMaterial.jsx
│   │   │
│   │   ├── UI/
│   │   │      Navbar.jsx
│   │   │      Sidebar.jsx
│   │   │      ControlPanel.jsx
│   │   │
│   │   └── Effects/
│   │          Bloom.jsx
│   │          Lighting.jsx
│   │
│   ├── hooks/
│   │      useAnimation.js
│   │      useParticles.js
│   │
│   ├── utils/
│   │      math.js
│   │      colors.js
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md


PROJECT DETAILS 
This is exactly the kind of situation where a **context document** shines. Instead of giving an AI agent scattered prompts, you give it a single, comprehensive design brief that defines the project's purpose, architecture, standards, and long-term vision.

The document below is written as a **master context file** for an AI coding agent (such as Claude Code, OpenCode, Codex, Cursor, Windsurf, Roo Code, Augment, or Antigravity). It tells the agent *what to build, why it exists, and how it should evolve*, rather than just listing tasks.

---

# PROJECT CONTEXT

## Project Name

**Project Cube**

## Version

v1.0

## Project Type

Interactive 3D Visualization Platform

## Primary Objective

Project Cube is a modern, scalable React application that renders a real-time interactive particle cube using Three.js and React Three Fiber. Although the initial implementation is a visual particle cube, the project is intentionally designed as the foundation for a much larger interactive desktop environment capable of integrating AI, computer vision, gesture recognition, audio visualization, and cloud-based intelligence.

The application should not be treated as a simple graphics demo. Instead, it should be architected as a modular software platform that can grow over time without requiring major rewrites.

---

# Project Philosophy

The goal is not simply to display a rotating cube.

The goal is to build a reusable rendering platform where the particle cube becomes the central interactive object that can respond to user input, AI analysis, external APIs, real-time events, and future hardware integrations.

Every system should therefore be designed for extensibility, maintainability, and performance.

---

# Initial Project Goal

The first milestone is to reproduce the existing cube visualization from the provided `cube.jsx` component while restructuring it into a clean, production-quality React application.

The provided cube component is considered legacy source code.

It should be analyzed, refactored where appropriate, and integrated into a scalable architecture.

---

# Technology Stack

## Core

* React
* Vite
* JavaScript (ES Modules)

## 3D Engine

* Three.js

## React Integration

* React Three Fiber

## Helper Library

* Drei

## Rendering

* WebGL

## Graphics

* GLSL shaders (future)

## Effects

* Post Processing
* Bloom
* Tone Mapping

## Styling

* CSS Modules or Tailwind CSS (project should remain styling-framework agnostic)

## Version Control

Git

---

# Development Philosophy

The application must follow modern software engineering principles.

The architecture should prioritize

* modularity
* scalability
* readability
* separation of concerns
* reusable components
* performance
* maintainability

The AI agent should avoid creating monolithic components whenever possible.

---

# Rendering Pipeline

The rendering flow should follow this hierarchy:

Application

↓

Scene

↓

Camera

↓

Lighting

↓

Effects

↓

Particle System

↓

Renderer

↓

GPU

Each responsibility should remain isolated inside its own module.

---

# Existing Asset

The supplied `cube.jsx` is the only existing source file.

It currently contains

* scene creation
* particle generation
* animation
* rendering logic
* bloom effect

This should **not remain as one large component.**

The AI agent should progressively split responsibilities into smaller reusable components whenever practical.

---

# Recommended Architecture

```text
project-cube/

public/

src/

assets/

components/

Cube/

ParticleSwarm.jsx

Cube.jsx

CubeMaterial.jsx

CubeAnimation.jsx

Scene/

Scene.jsx

Camera.jsx

Lighting.jsx

Environment.jsx

Effects/

Bloom.jsx

PostProcessing.jsx

UI/

ControlPanel.jsx

Navbar.jsx

Sidebar.jsx

hooks/

useAnimation.js

useParticles.js

useMouse.js

utils/

math.js

noise.js

random.js

constants.js

styles/

App.jsx

main.jsx

package.json

vite.config.js
```

---

# Component Responsibilities

## App

Top level application.

Responsible only for application composition.

No rendering logic should exist here.

---

## Scene

Owns

* Canvas
* Camera
* Lights
* Environment
* Effects

Acts as the root of the Three.js world.

---

## Cube

Represents the particle cube only.

No UI code.

No application logic.

---

## ParticleSwarm

Responsible for

* particle creation
* particle positions
* instance updates
* animation state

---

## CubeAnimation

Contains only animation algorithms.

Should expose reusable animation functions.

Examples

Cube Formation

Wave

Explosion

Morph

Spiral

Pulse

Noise

---

## Effects

Responsible for

Bloom

Tone Mapping

Future

Chromatic Aberration

Motion Blur

Depth of Field

---

## Hooks

Custom hooks should encapsulate reusable logic.

Examples

Animation timing

Mouse interaction

Window resize

Particle calculations

---

## Utilities

Contains

mathematics

random generation

vector helpers

color interpolation

noise algorithms

No React code should exist here.

---

# Performance Goals

The application should comfortably render

20,000+

instanced particles

at

60 FPS

on mid-range hardware.

Performance considerations include

* InstancedMesh
* Memoization
* Object reuse
* Avoid unnecessary allocations
* Efficient animation loops
* GPU-friendly rendering
* Frustum culling where applicable

---

# Code Standards

The AI agent should

Use functional components.

Prefer hooks over classes.

Avoid duplicated code.

Keep files focused on a single responsibility.

Use descriptive naming.

Avoid deeply nested logic.

Comment only where necessary.

Prioritize readability over cleverness.

---

# Folder Organization Principles

Every folder should have one responsibility.

Components should never become "dumping grounds."

Business logic should not live inside rendering components.

Rendering code should not contain UI logic.

---

# Future Roadmap

The architecture should anticipate future modules.

## AI

Emotion Recognition

Face Detection

Voice Assistant

LLM Integration

Natural Language Commands

Context Memory

---

## Interaction

Mouse Interaction

Keyboard Shortcuts

Gesture Recognition

Touch Input

Game Controller Support

---

## Sensors

Webcam

Microphone

Depth Camera

Eye Tracking

Motion Sensors

---

## Visualization

Music Reactive Particles

Weather Visualization

Calendar Visualization

Network Activity

CPU Usage

System Monitoring

---

## Networking

Cloud Synchronization

User Profiles

Shared Experiences

Realtime Collaboration

---

## Desktop

Desktop Widget

Electron Packaging

Background Mode

System Tray

Notifications

---

# AI Integration Philosophy

Artificial Intelligence should not directly manipulate rendering code.

Instead

AI

↓

Command Layer

↓

Animation Controller

↓

Particle System

↓

Renderer

This keeps rendering independent of AI implementation.

---

# Long-Term Vision

Eventually the cube should become an intelligent interface capable of reacting to

voice

emotion

gestures

time

weather

calendar

notifications

music

system events

cloud APIs

AI conversations

The cube becomes the user's interactive desktop companion rather than simply a rendered object.

---

# Git Workflow

Commits should remain small and meaningful.

Example progression

```
Initial Vite Setup

Configure Three.js

Integrate Cube Component

Refactor Particle System

Implement Scene Architecture

Add Bloom Pipeline

Optimize Rendering

Add Mouse Interaction

Introduce Animation Controller

Prepare AI Module

Add Desktop Integration
```

Feature branches should be used for major systems.

---

# Development Constraints

The AI agent should never introduce unnecessary complexity.

Every new dependency must have a clear purpose.

Avoid premature optimization unless profiling indicates a bottleneck.

Maintain compatibility with current stable React and Vite releases.

Favor incremental improvements over large rewrites.

---

# Definition of Success

The project will be considered successful if it evolves into a maintainable platform where new capabilities (AI, interaction, visualization, desktop features) can be added with minimal impact on existing code, while preserving smooth rendering performance and a clean architecture.

---

## Instructions for the AI Agent

When contributing to this project, always:

1. Analyze the existing architecture before making changes.
2. Prefer extending existing systems over replacing them.
3. Keep rendering, animation, UI, and business logic separated.
4. Explain architectural decisions when introducing new modules.
5. Optimize for long-term maintainability rather than the shortest implementation.
6. Treat the current `cube.jsx` as the initial rendering prototype, not the final architecture.
7. Ensure every commit leaves the project in a runnable state.
8. Design every new module with future AI, desktop, and interaction features in mind.
9. Follow modern React and Three.js best practices.
10. Build this as a professional-grade software project, not just a graphics demonstration.

This document should serve as the **single source of truth** for the project's direction and guide every architectural decision throughout development.

