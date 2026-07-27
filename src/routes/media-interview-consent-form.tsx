import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/media-interview-consent-form";

export const Route = createFileRoute("/media-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
