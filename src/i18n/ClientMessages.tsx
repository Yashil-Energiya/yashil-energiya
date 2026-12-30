import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

// Read only by server components, never sent to the browser.
const SERVER_ONLY = ["AboutPage", "CeoPage", "DocumentsPage", "InstallationPage"];

// Large dictionaries that client components need on a few pages only. Such a
// page wraps its content in <ClientMessages include={[...]}>.
const PAGE_ONLY = [
  "CalculatorPage",
  "ChargingGuide",
  "ChargingStationPage",
  "MicroGesPage",
  "SolarPanelsPage",
] as const;

type Props = {
  children: ReactNode;
  include?: readonly (typeof PAGE_ONLY)[number][];
};

/** Provides client components with the shared messages plus the `include`d ones. */
export async function ClientMessages({ children, include = [] }: Props) {
  const omitted = new Set<string>([...SERVER_ONLY, ...PAGE_ONLY]);
  include.forEach((namespace) => omitted.delete(namespace));

  const messages = Object.fromEntries(
    Object.entries(await getMessages()).filter(([name]) => !omitted.has(name)),
  );

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
