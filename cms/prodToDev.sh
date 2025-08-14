#!/bin/zsh

### SANITY EXPORT
if [ "$1" = "-t" ]; then
    npx sanity dataset export production schema.tar.gz --no-assets --types $2
elif [ "$1" = "-a" ]; then
    npx sanity dataset export production schema.tar.gz --no-assets
else
    echo "Use -a to dump all data.\nUse -t typeA,typeB,... to dump selected types"
    exit
fi

### UNTAR
tar -xzvf schema.tar.gz

# ### SELECT FOLDER NAME
FOLDER=$(find . -type d -regex "\.\/production.*")

### SANITY IMPORT
npx sanity dataset import $FOLDER/data.ndjson development --replace

### TEMP FILES CLEANUP
rm -rf $FOLDER schema.tar.gz
