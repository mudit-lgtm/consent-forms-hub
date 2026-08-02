import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/nhs/nhs-consent-form-4";

export const Route = createFileRoute("/nhs-consent-forms/nhs-consent-form-4")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
