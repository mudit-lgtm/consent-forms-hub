import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/waiver/pillar";

export const Route = createFileRoute("/waiver-forms/")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
