import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/photo-release-form";

export const Route = createFileRoute("/photo-release-forms/photo-release-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
