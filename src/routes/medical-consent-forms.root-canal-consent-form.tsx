import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/medical/root-canal-consent-form";

export const Route = createFileRoute("/medical-consent-forms/root-canal-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
