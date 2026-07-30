import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/travel/pillar";

export const Route = createFileRoute("/travel-consent-forms/")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
