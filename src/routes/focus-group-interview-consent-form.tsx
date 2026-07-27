import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/focus-group-interview-consent-form";

export const Route = createFileRoute("/focus-group-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
