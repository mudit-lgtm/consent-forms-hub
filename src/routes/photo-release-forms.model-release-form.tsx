import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/model-release-form";

export const Route = createFileRoute("/photo-release-forms/model-release-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
