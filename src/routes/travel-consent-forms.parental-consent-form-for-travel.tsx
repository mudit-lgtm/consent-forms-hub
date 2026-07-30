import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/travel/parental-consent-form-for-travel";

export const Route = createFileRoute("/travel-consent-forms/parental-consent-form-for-travel")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
