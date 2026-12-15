set -euo pipefail
cd "$(dirname "$0")"

echo "== Frontend: instalacja z package-lock.json, linter, build do TaskBoard.Api/wwwroot"
(cd taskboard-web && npm ci && npm run lint && npm run build)

echo "== Backend: publikacja (razem z wwwroot)"
rm -rf publish
dotnet publish TaskBoard.Api -c Release -o publish

echo "== Migracje: pakiet efbundle"
(cd TaskBoard.Api && dotnet ef migrations bundle --force -o ../publish/efbundle)

echo "Gotowe: $(pwd)/publish"