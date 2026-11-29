import FeaturedSpeakers from "#/components/featured_speakers";
import HeroSection from "#/components/HeroSection";
import ScheduledHighLights from "#/components/scheduled";
import Tracks from "#/components/tracks";
import { SITE_NAME, SITE_URL, seo } from "#/lib/seo";
import { conferenceQueryOptions } from "#/queries/get-conference";
import {
  allSpeakersQueryOptions,
  featuredSpeakersQueryOptions,
} from "#/queries/get-speakers";
import { tracksQueryOptions } from "#/queries/get-tracks";
import type { QueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

async function homeLoader({
  context,
}: {
  context: { queryClient: QueryClient };
}) {
    const [, conference] = await Promise.all([
      context.queryClient.query(featuredSpeakersQueryOptions()),
      context.queryClient.query(conferenceQueryOptions()),
      context.queryClient.query(tracksQueryOptions()),
      context.queryClient.query(allSpeakersQueryOptions()),
    ]);
    return { conference };
  }

export const Route = createFileRoute("/")({
  head: ({ loaderData }) => {
    const base = seo({
      title: "DevConf 2026 – Tech Conference",
      description:
        "DevConf 2026 is a three-day tech conference on frontend, performance, accessibility and tooling. See the speakers, tracks and schedule.",
      path: "/",
    });
    const conference = loaderData?.conference;

    return {
      ...base,
      scripts: conference
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Event",
                name: SITE_NAME,
                url: SITE_URL,
                description: conference.tagline ?? undefined,
                startDate: conference.startDate,
                endDate: conference.endDate,
                eventAttendanceMode:
                  "https://schema.org/OfflineEventAttendanceMode",
                eventStatus: "https://schema.org/EventScheduled",
                location: conference.location
                  ? {
                      "@type": "Place",
                      name: conference.location.venue,
                      address: conference.location.cityAbbreviation,
                    }
                  : undefined,
              }),
            },
          ]
        : [],
    };
  },
  loader: homeLoader,
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />
      {/* Tracks Section */}
      <Tracks />
      {/* Featured Speakers Section */}
      <FeaturedSpeakers />
      {/* Scheduled Highlights */}
      <ScheduledHighLights />
    </>
  );
}
