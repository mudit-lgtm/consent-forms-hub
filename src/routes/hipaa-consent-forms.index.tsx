import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/hipaa/pillar";

export const Route = createFileRoute("/hipaa-consent-forms/")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
