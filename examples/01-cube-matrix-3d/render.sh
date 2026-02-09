#!/bin/bash
cd "$(dirname "$0")"
node node_modules/@remotion/cli/remotion-cli.js render src/Root.tsx CubeMatrix3D out/cube-matrix.mp4
