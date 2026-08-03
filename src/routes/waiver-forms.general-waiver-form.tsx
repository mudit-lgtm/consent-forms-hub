import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/waiver/general-waiver-form";

export const Route = createFileRoute("/waiver-forms/general-waiver-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
