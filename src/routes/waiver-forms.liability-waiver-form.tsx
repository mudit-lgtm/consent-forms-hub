import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/waiver/liability-waiver-form";

export const Route = createFileRoute("/waiver-forms/liability-waiver-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
