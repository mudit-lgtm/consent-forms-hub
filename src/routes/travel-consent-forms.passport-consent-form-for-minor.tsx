import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/travel/passport-consent-form-for-minor";

export const Route = createFileRoute("/travel-consent-forms/passport-consent-form-for-minor")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
