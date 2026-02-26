export const API_URL = (() => {
  const url = process.env.REACT_APP_API_URL;
  if (!url) {
    throw new Error('Missing REACT_APP_API_URL');
  }
  return url;
})();