import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/photo/pillar";

export const Route = createFileRoute("/photo-release-forms/")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
