#!/bin/bash
# Builds what the server needs: the browser's part, and the program that writes the pages.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p target
blood build site.bw_call -o target/site.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
# For the server's processor, not this computer's.
BLOOD_CPU=x86-64-v3 blood build site.main -o target/pages
