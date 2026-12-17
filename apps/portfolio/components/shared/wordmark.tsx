import type { ReactNode } from "react";

export default function Wordmark({ name, symbol }: { name: string; symbol?: ReactNode }) {
  const separator = name.lastIndexOf(".");
  if (separator < 0) return name;

  return (
    <>
      {name.slice(0, separator)}
      {symbol ?? <span aria-hidden="true" className="mx-[0.03em] inline-block size-[0.37em] bg-[url('/hero-cursor.svg')] bg-contain bg-center bg-no-repeat" />}
      {name.slice(separator + 1)}
    </>
  );
}
