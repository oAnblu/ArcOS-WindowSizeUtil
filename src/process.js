const html = await loadHtml("body.html");

class proc extends ThirdPartyAppProcess {
	constructor(handler, pid, parentPid, app, workingDirectory, ...args) {
		super(handler, pid, parentPid, app, workingDirectory);
	}

	async render() {
		const body = this.getBody();
		body.innerHTML = html;

		this.main();
	}

	main() {
		if (this._disposed) return;

		const elm = document.getElementById(
			"oAnblu_winsizeutil_widthandheight",
		);

		const win = this.getWindow();
		new ResizeObserver(() => {
			if (this._disposed) return;
			elm.textContent = `${Math.round(win.offsetWidth)}x${Math.round(win.offsetHeight)}`;
		}).observe(win);
	}
}

return { proc };
