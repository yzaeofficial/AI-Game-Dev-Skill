---
name: shader-programming
description: Understand and implement portable real-time shader effects, coordinate spaces, material inputs, precision, and GPU cost across graphics APIs.
status: research-backed
engines: engine-neutral concepts; shader dialects are engine-specific
---

# Shader Programming

## Workflow
1. Identify the rendering backend, shader language, supported feature level, and target devices before writing code.
2. Name every coordinate space used and convert vectors consistently.
3. Separate vertex-stage work from fragment/pixel-stage work. Keep interpolated data small and purposeful.
4. Use textures, uniforms, and vertex attributes deliberately; document channel packing and color-space assumptions.
5. Prefer stable math and guard divisions, normalization, and precision-sensitive operations.
6. Limit texture samples, overdraw, dynamic branches, and expensive per-pixel operations on mobile targets.
7. Compile with the target shader compiler and test on the actual renderer. A shader that compiles in a desktop preview may fail on a mobile backend.
8. Provide a fallback material or quality tier when the target device lacks the required feature.

## Verification
Test on light and dark backgrounds, at multiple distances, with motion, transparency, and target graphics settings. Check shader compile logs, GPU frame time, precision artifacts, and fallback behavior.

## References
- https://docs.godotengine.org/en/stable/tutorials/shaders/
- https://www.khronos.org/opengl/wiki/Shader
- https://learn.microsoft.com/en-us/windows/win32/direct3dhlsl/dx-graphics-hlsl
