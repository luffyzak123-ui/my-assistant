# Small fixes for the base64 parts of app.js and package-lock.json.
# The parts are joined by the build, corrected here, then decoded and unzipped.
import sys

FIXES = {
    "app": [[2500, 2, ""], [2499, 0, "Mo"]],
    "lock": [[2999, 1, "O"]],
}

name = sys.argv[1]
data = sys.stdin.read().replace("\n", "")
for pos, length, repl in sorted(FIXES[name], key=lambda f: -f[0]):
    data = data[:pos] + repl + data[pos + length:]
sys.stdout.write(data)
