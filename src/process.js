const html = await loadHtml("body.html");

class proc extends ThirdPartyAppProcess {
  constructor(pid, parentPid, app, operationId, workingDirectory) {
    super(pid, parentPid, app, operationId, workingDirectory);
  }

  async render() {
    const body = this.getBody();
    const win = this.getWindow();

    body.innerHTML = html;
    const elm = body.querySelector("#widthAndHeight");

    new ResizeObserver(() => {
      if (this._disposed) return;
      elm.textContent = `${Math.round(win.offsetWidth)}x${Math.round(win.offsetHeight)}`;
    }).observe(win);
  }
}

return { proc };
