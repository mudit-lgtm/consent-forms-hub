import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/video-interview-consent-form";

export const Route = createFileRoute("/video-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
