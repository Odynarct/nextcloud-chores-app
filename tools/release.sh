#!/bin/sh

set -e
set -u

version="$(git describe)"

echo "Packaging version '${version}'"

npm run build
make appstore
rsync -avz build/artifacts/appstore/chores.tar.gz root@teo.sinyax.net:/srv/www/cdn/chores_${version}.tar.gz
echo "URL: https://teo.sinyax.net/cdn/chores_${version}.tar.gz"
make sign
