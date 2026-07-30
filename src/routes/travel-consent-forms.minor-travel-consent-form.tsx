import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/travel/minor-travel-consent-form";

export const Route = createFileRoute("/travel-consent-forms/minor-travel-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
