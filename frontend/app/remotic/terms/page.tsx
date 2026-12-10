import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Remotic Terms of Use | Aegontech.dev",
  description: "Terms for using the Remotic app and for Remotic Pro purchases.",
  alternates: { canonical: "https://aegontech.dev/remotic/terms" },
};

export default function RemoticTerms() {
  return (
    <LegalPage
      product="Remotic"
      title="Terms of Use"
      updated="December 10, 2026"
      intro={
        <p>
          These terms apply to the Remotic app, provided by AegonTech LLC (&quot;we&quot;). By using the app you
          agree to them. If you got the app from the App Store, Apple&apos;s standard licensed application end user
          licence agreement also applies; from Google Play, the Google Play terms of service.
        </p>
      }
      sections={[
        {
          heading: "The app",
          body: (
            <>
              <p>
                Remotic lets you control Android TV and Google TV devices on your own Wi-Fi network from your
                phone. You may use it on devices you own or are allowed to control.
              </p>
              <p>
                We license the app to you for personal use. You may not resell it, or copy, modify or reverse engineer
                it except where the law allows that regardless of these terms.
              </p>
            </>
          ),
        },
        {
          heading: "Remotic Pro",
          body: (
            <>
              <p>The remote is free. Remotic Pro adds extra features and is offered in two ways:</p>
              <ul>
                <li>
                  <strong>Lifetime:</strong> one payment. Pro stays unlocked on your store account for as long as the
                  app is offered.
                </li>
                <li>
                  <strong>Yearly:</strong> a subscription charged to your store account once a year. It renews
                  automatically unless you cancel at least 24 hours before the current period ends. You can manage or
                  cancel it in your App Store or Google Play account settings. Cancelling stops the next renewal; Pro
                  stays active until the paid period ends.
                </li>
              </ul>
              <p>
                Prices are shown in the app before you buy. Payments and refunds are handled by Apple or Google under
                their own rules. &quot;Restore purchase&quot; in the app brings Pro back on a new phone that uses the
                same store account.
              </p>
            </>
          ),
        },
        {
          heading: "Compatibility",
          body: (
            <p>
              The app depends on the remote-control service built into your TV and on your home network. TV makers and
              software updates can change how that service behaves. We work to keep the app compatible, but we cannot
              promise that it works with every TV, every software version or every network.
            </p>
          ),
        },
        {
          heading: "No warranty and limits of liability",
          body: (
            <p>
              The app is provided as it is, without warranties of any kind, as far as the law allows. As far as the
              law allows, we are not liable for indirect or consequential damages, and our total liability is limited
              to the amount you paid for Remotic Pro in the twelve months before the claim. Nothing here limits
              rights you have under consumer law that cannot be waived.
            </p>
          ),
        },
        {
          heading: "Trademarks",
          body: (
            <p>
              Remotic is an independent app. It is not affiliated with, endorsed by or sponsored by Google or any
              TV maker. Android TV and Google TV are trademarks of Google LLC. Other names belong to their owners.
            </p>
          ),
        },
        {
          heading: "Changes and governing law",
          body: (
            <p>
              We may update these terms; the date at the top shows the latest version. These terms are governed by the
              laws of the State of Delaware, USA, without affecting the protection your local consumer law gives you.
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
