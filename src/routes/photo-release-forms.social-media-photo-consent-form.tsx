import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/social-media-photo-consent-form";

export const Route = createFileRoute("/photo-release-forms/social-media-photo-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
