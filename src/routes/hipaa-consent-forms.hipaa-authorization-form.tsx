import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/hipaa/hipaa-authorization-form";

export const Route = createFileRoute("/hipaa-consent-forms/hipaa-authorization-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
