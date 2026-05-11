import { hostname } from "node:os";
import { createServerFn } from "@tanstack/react-start";
import { renderToReadableStream } from "@tanstack/react-start/rsc";

function ModalContent() {
  return (
    <div className="space-y-3 text-sm">
      <p className="text-base font-semibold">
        これは server で render された Server Component です。
      </p>
      <ul className="space-y-1 [&>li]:flex [&>li]:gap-2">
        <li>
          <span className="font-mono text-xs opacity-70">node:</span>
          <span>{process.version}</span>
        </li>
        <li>
          <span className="font-mono text-xs opacity-70">hostname:</span>
          <span>{hostname()}</span>
        </li>
        <li>
          <span className="font-mono text-xs opacity-70">server time:</span>
          <span>{new Date().toISOString()}</span>
        </li>
      </ul>
    </div>
  );
}

export const getModalRSC = createServerFn({ method: "GET" }).handler(
  async () => {
    return renderToReadableStream(<ModalContent />);
  },
);
