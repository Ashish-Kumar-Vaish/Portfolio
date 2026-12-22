const ABSOLUTE_URL_PATTERN = /^(?:[a-z]+:|\/\/)/i;

const resolveAssetUrl = (path) => {
  if (!path || ABSOLUTE_URL_PATTERN.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL || "/";

  if (path.startsWith(base)) {
    return path;
  }

  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, "");

  return `${normalizedBase}${normalizedPath}`;
};

export default resolveAssetUrl;
