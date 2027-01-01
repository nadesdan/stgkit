// "Add to home screen" help in Settings. Hidden when the app is already installed.
export function initInstall(box) {
  if (!box) return;
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) { box.hidden = true; return; }
  const button = box.querySelector('button');
  let prompt = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; button.hidden = false; });
  addEventListener('appinstalled', () => { box.hidden = true; });
  button.onclick = async () => { if (!prompt) return; await prompt.prompt(); prompt = null; button.hidden = true; };
}
