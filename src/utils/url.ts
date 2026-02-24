function queryURLParams(url: string, paramName: string): string {
  let pattern = /([^?&=]+)=([^&]+)/g;
  let params: Record<string, string> = {};

  let match;
  while ((match = pattern.exec(url)) !== null) {
    let key = decodeURIComponent(match[1]);
    let value = decodeURIComponent(match[2]);
    params[key] = value;
  }
  if (params[paramName]) {
    return params[paramName];
  } else {
    return '';
  }
}

export { queryURLParams };
