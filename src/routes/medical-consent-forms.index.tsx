import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/medical/pillar";

export const Route = createFileRoute("/medical-consent-forms/")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
