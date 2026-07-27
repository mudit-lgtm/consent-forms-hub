import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/what-is-an-interview-consent-form";

export const Route = createFileRoute("/what-is-an-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
