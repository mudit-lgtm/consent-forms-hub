import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/video-release-form";

export const Route = createFileRoute("/photo-release-forms/video-release-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
