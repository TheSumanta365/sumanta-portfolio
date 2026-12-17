import { useState } from "react";
import { RotateCw } from "lucide-react";
import { profile } from "./data";

const commands = [
  ["whoami", profile.name + " · DevOps Engineer"],
  ["pwd", profile.location],
  ["cat focus.txt", "Kubernetes · AWS · CI/CD"],
];
export default function Console() {
  const [i, set] = useState(0);
  const [cmd, result] = commands[i];
  return (
    <div className="visual">
      <div className="terminal">
        <div className="bar flex items-center">
          <span aria-hidden="true">● ● ●</span>Simulated terminal
          <button
            aria-label="Show next terminal command"
            title="Next command"
            onClick={() => set((i + 1) % commands.length)}
          >
            <RotateCw size={16} />
          </button>
        </div>
        <div key={cmd} className="output" aria-live="polite">
          <b>❯</b> {cmd}
          <div>{result}</div>
          <b>❯</b> <i />
        </div>
      </div>
    </div>
  );
}
