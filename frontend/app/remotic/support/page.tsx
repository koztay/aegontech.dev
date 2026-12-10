import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Remotic Support | Aegontech.dev",
  description: "Help with finding, pairing and controlling your TV with Remotic.",
  alternates: { canonical: "https://aegontech.dev/remotic/support" },
};

export default function RemoticSupport() {
  return (
    <LegalPage
      product="Remotic"
      title="Support"
      intro={
        <p>
          Remotic controls Android TV and Google TV devices over your Wi-Fi. Most problems are solved by the
          connection check inside the app: open Settings, then Connection check. The common cases are below. For
          anything else, write to <a href="mailto:support@aegontech.dev">support@aegontech.dev</a>.
        </p>
      }
      sections={[
        {
          heading: "My TV is not in the list",
          body: (
            <ul>
              <li>Wake the TV with its own remote.</li>
              <li>Put the phone and the TV on the same Wi-Fi network. A guest network keeps devices apart.</li>
              <li>
                On iPhone, allow Local Network for Remotic in Settings. On Android 17 or later, allow Nearby
                devices.
              </li>
              <li>Turn off any VPN on the phone.</li>
              <li>
                If the TV still does not appear, add it by IP address. On the TV: Settings, Network &amp; Internet,
                your Wi-Fi network, IP address.
              </li>
            </ul>
          ),
        },
        {
          heading: "The app says the TV's remote service is off",
          body: (
            <ul>
              <li>On the TV, open Settings, Apps, See all apps, Show system apps.</li>
              <li>Open &quot;Android TV Remote Service&quot;. If it says Disabled, choose Enable.</li>
              <li>Update it from the Play Store on the TV if an update is offered, then restart the TV.</li>
            </ul>
          ),
        },
        {
          heading: "The TV asks for a code again",
          body: (
            <p>
              A TV forgets paired phones after a factory reset, and may after a system update. Choose Pair
              again in the app and enter the new code shown on the TV.
            </p>
          ),
        },
        {
          heading: "Typing does not reach the TV",
          body: (
            <p>
              Select a text field on the TV first, so its on-screen keyboard is showing, then open the keyboard in the
              app. Some TV apps draw their own keyboard and only accept the direction keys.
            </p>
          ),
        },
        {
          heading: "Purchases",
          body: (
            <p>
              Pro is tied to your App Store or Google Play account. On a new phone, open Settings in the app and
              choose Restore purchase. Refunds are handled by Apple or Google.
            </p>
          ),
        },
      ]}
    />
  );
}
