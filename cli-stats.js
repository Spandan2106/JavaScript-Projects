    characters,
    bytes: stat.size,
  };
}

async function getDirectoryStats(dirPath) {
  let files = 0;
  let directories = 0;
  let totalBytes = 0;

  async function walk(currentDir) {
    const entries = await fs.readdir(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        directories += 1;
        await walk(fullPath);
        files += 1;
