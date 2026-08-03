import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/waiver/field-trip-waiver-form";

export const Route = createFileRoute("/waiver-forms/field-trip-waiver-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
