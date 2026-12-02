E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
D=$(cd "$(dirname "$0")/.." && pwd -W)
"$E" --headless --disable-gpu --no-pdf-header-footer --allow-file-access-from-files --print-to-pdf="$D\public\instruction.pdf" "file:///$D/instructions_src/instruction.html" >/dev/null 2>&1
