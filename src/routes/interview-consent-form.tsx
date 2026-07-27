import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/pillar";

export const Route = createFileRoute("/interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
