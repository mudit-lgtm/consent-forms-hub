import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/waiver/sports-waiver-form";

export const Route = createFileRoute("/waiver-forms/sports-waiver-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
