import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/hipaa/hipaa-compliant-consent-form";

export const Route = createFileRoute("/hipaa-consent-forms/hipaa-compliant-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
