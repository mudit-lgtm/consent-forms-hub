import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/medical/oral-surgery-consent-form";

export const Route = createFileRoute("/medical-consent-forms/oral-surgery-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
