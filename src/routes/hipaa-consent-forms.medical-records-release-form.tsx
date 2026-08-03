import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/hipaa/medical-records-release-form";

export const Route = createFileRoute("/hipaa-consent-forms/medical-records-release-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
