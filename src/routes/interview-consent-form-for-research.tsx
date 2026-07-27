import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/interview-consent-form-for-research";

export const Route = createFileRoute("/interview-consent-form-for-research")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
