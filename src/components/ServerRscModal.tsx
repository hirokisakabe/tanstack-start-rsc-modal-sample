import { Suspense, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFromReadableStream } from "@tanstack/react-start/rsc";
import { getModalRSC } from "#/server/modal-rsc";

function ModalBody() {
  const { data } = useSuspenseQuery({
    queryKey: ["rsc", "modal-rsc"],
    queryFn: async () => createFromReadableStream(await getModalRSC()),
    staleTime: Infinity,
  });
  return <>{data}</>;
}

export default function ServerRscModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-[rgba(23,58,64,0.2)] bg-white/70 px-5 py-2.5 text-sm font-semibold text-[var(--sea-ink)] no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
      >
        Open RSC modal
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Server Component Modal"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <strong className="text-sm uppercase tracking-wide opacity-70">
                Loaded on demand
              </strong>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-full px-2 py-1 text-lg leading-none hover:bg-black/5"
              >
                ×
              </button>
            </div>
            <Suspense fallback={<p className="text-sm">サーバから取得中…</p>}>
              <ModalBody />
            </Suspense>
          </div>
        </div>
      )}
    </>
  );
}
