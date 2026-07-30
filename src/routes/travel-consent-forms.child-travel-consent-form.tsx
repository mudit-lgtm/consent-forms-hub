import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/travel/child-travel-consent-form";

export const Route = createFileRoute("/travel-consent-forms/child-travel-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
