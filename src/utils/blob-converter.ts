export const base64toBlob = (data: string) => {
  const pdfContentType = 'application/pdf';
  const base64WithoutPrefix = data.substr(`data:${pdfContentType};base64,`.length);

  const bytes = atob(base64WithoutPrefix);
  let length = bytes.length;
  const out = new Uint8Array(length);

  // eslint-disable-next-line no-plusplus
  while (length--) {
    out[length] = bytes.charCodeAt(length);
  }

  return new Blob([out], { type: pdfContentType });
};
