import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/photography-consent-form";

export const Route = createFileRoute("/photo-release-forms/photography-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
