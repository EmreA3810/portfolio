export const EMAIL_ADDRESS = 'emreakdag278@gmail.com';

function fallbackExecCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      const writePromise = navigator.clipboard.writeText(text).then(() => true);
      const timeoutPromise = new Promise<boolean>((resolve) =>
        window.setTimeout(() => resolve(false), 150)
      );
      const copiedViaApi = await Promise.race([writePromise, timeoutPromise]);
      if (copiedViaApi) return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  return fallbackExecCopy(text);
}
