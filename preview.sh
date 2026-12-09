#!/bin/bash
cd "$(dirname "$0")"
echo "Starting local portfolio server on http://localhost:8080"
echo "Press Ctrl+C to stop the server."
python3 -m http.server 8080
