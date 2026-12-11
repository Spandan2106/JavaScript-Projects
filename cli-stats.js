    characters,
    bytes: stat.size,
  };
}

async function getDirectoryStats(dirPath) {
  let files = 0;
  let directories = 0;
  let totalBytes = 0;

    const entries = await fs.readdir(currentDir, { withFileTypes: true });
