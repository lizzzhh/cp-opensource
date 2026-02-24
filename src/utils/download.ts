export function downloadJson(jsonObj: any, fileName: string): void {
  const jsonString: string = JSON.stringify(jsonObj);
  const blob: Blob = new Blob([jsonString], { type: 'application/json' });
  const url: string = URL.createObjectURL(blob);
  const a: HTMLAnchorElement = document.createElement('a');
  a.href = url;
  a.download = `${fileName}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 0);
}

export function loadText(accept: string, callback: (data: string) => void) {
  let file = document.createElement('input');
  file.type = 'file';
  file.accept = accept;
  file.onchange = function (e) {
    if (!e.target) return;
    // @ts-ignore
    let file = e.target.files[0];
    try {
      let reader = new FileReader();
      reader.readAsText(file);
      reader.onload = function (o) {
        if (!o.target) return;
        if (typeof o.target.result === 'string') {
          let data = o.target.result;
          callback(data);
        }
      };
    } catch (e) {
      console.error('[utils]loadTextError', e);
    }
  };
  file.click();
}
