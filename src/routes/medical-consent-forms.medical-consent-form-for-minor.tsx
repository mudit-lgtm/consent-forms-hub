import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/medical/medical-consent-form-for-minor";

export const Route = createFileRoute("/medical-consent-forms/medical-consent-form-for-minor")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
