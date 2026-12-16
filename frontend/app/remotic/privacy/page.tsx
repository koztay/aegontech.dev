import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Remotic Privacy Policy | Aegontech.dev",
  description: "What the Remotic app stores, what leaves your phone, and who processes purchases.",
  alternates: { canonical: "https://aegontech.dev/remotic/privacy" },
};

export default function RemoticPrivacy() {
  return (
    <LegalPage
      product="Remotic"
      title="Privacy Policy"
      updated="December 16, 2026"
      intro={
        <>
          <p>
            Remotic is a phone remote for Android TV and Google TV devices, made by AegonTech LLC. This policy
            says what the app stores, what leaves your phone, and who else is involved.
          </p>
          <p>
            <strong>In short:</strong> there is no account, no advertising and no analytics. The app talks to your TV
            directly over your own Wi-Fi network. We do not receive anything about your TV or what you watch.
          </p>
        </>
      }
      sections={[
        {
          heading: "What stays on your phone",
          body: (
            <>
              <p>The app keeps the following on your device only. It is never sent to us.</p>
              <ul>
                <li>The TVs you paired: the name, the local network address and the security certificate of each TV.</li>
                <li>A security certificate that identifies your phone to your TVs, kept in the system keychain.</li>
                <li>Your app shortcuts, macros and settings.</li>
              </ul>
              <p>Removing a TV in the app deletes its entry. Deleting the app deletes everything above.</p>
            </>
          ),
        },
        {
          heading: "Local network access",
          body: (
            <p>
              The app asks for access to your local network. It uses it to find TVs on your Wi-Fi, to connect to the
              TV you choose, and, when you run the connection check, to test which addresses on your network answer
              as a TV. Key presses, typed text and app shortcuts go from your phone straight to your TV. None of this
              traffic passes through our servers or anyone else&apos;s.
            </p>
          ),
        },
        {
          heading: "Microphone",
          body: (
            <>
              <p>
                Voice search is optional. The app asks for the microphone the first time you use it and records only
                while it shows that it is listening: after you press the microphone key, or after you press the voice
                search button of an app on your TV.
              </p>
              <p>
                The sound goes straight from your phone to your TV over your own network. The app does not keep it and
                we never receive it. Your TV, or the app on it that asked, turns it into text with its own voice
                service, usually Google&apos;s. Their privacy policies apply to that step.
              </p>
            </>
          ),
        },
        {
          heading: "Purchases",
          body: (
            <>
              <p>
                Remotic Pro is sold through the App Store and Google Play. Apple or Google handles the payment; we
                never see your card or billing details.
              </p>
              <p>
                To know whether Pro is unlocked, the app asks the App Store or Google Play on your device which
                purchases your store account holds for this app. No other service is involved and we do not receive
                your purchase records.
              </p>
            </>
          ),
        },
        {
          heading: "What we do not collect",
          body: (
            <ul>
              <li>No name, email address or account.</li>
              <li>No location.</li>
              <li>No list of the apps on your TV and no record of what you watch, type or say.</li>
              <li>No advertising identifiers and no tracking across apps or websites.</li>
            </ul>
          ),
        },
        {
          heading: "Children",
          body: <p>The app is not directed at children and does not knowingly collect personal data from anyone.</p>,
        },
        {
          heading: "Changes",
          body: (
            <p>
              If the app starts to handle data differently, this page will be updated before the change ships, and the
              date at the top will change.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              AegonTech LLC, <a href="mailto:support@aegontech.dev">support@aegontech.dev</a>
            </p>
          ),
        },
      ]}
    />
  );
}
