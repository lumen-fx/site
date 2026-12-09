import { useState } from "react";
import { INSTALL_CMD, MSI_URL } from "../data";

// The install command with a copy button, and the Windows route under it.
export function InstallCommand() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be denied; the command is still selectable.
    }
  };

  return (
    <div className="install">
      <div className="install__line">
        <code className="install__cmd">
          <span className="install__prompt" aria-hidden="true">
            $
          </span>
          {INSTALL_CMD}
        </code>
        <button type="button" className="install__copy" onClick={copy} aria-label="Copy the install command">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="install__note">
        Linux and macOS. On Windows, run the <a href={MSI_URL}>installer</a>; it is not signed yet, so
        Windows asks before it runs.
      </p>
    </div>
  );
}
