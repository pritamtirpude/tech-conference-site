import SpeakerItem from "#/components/featured_speakers/SpeakerItem";
import SpeakerModal from "#/components/SpeakerModal";
import { seo } from "#/lib/seo";
import { allSpeakersQueryOptions } from "#/queries/get-speakers";
import { useUIStore } from "#/store";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";

export const Route = createFileRoute("/speakers")({
  head: () =>
    seo({
      title: "Speakers – DevConf 2026",
      description:
        "Meet the DevConf 2026 speakers: engineers and designers from leading companies sharing talks on frontend, performance, accessibility and tooling.",
      path: "/speakers",
    }),
  loader: async ({ context }) => {
    await context.queryClient.query(allSpeakersQueryOptions());
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { data: speakers } = useSuspenseQuery(allSpeakersQueryOptions());

  const selectedSpeaker = useUIStore((state) => state.selectedSpeaker);
  const closeSpeaker = useUIStore((state) => state.closeSpeaker);

  return (
    <section>
      <h1 className="text-dev-green-200 text-chakra-mobile-preset-2 lg:text-chakra-preset-2 md:text-chakra-tablet-preset-2 lowercase">
        // Speakers
      </h1>

      <ul className="mt-12 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-4">
        {speakers.map((speaker, index) => (
          <li key={speaker._id}>
            <SpeakerItem speaker={speaker} index={index} />
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {selectedSpeaker && (
          <SpeakerModal speaker={selectedSpeaker} onClose={closeSpeaker} />
        )}
      </AnimatePresence>
    </section>
  );
}
