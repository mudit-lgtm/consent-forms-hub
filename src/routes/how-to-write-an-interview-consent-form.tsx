import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/how-to-write-an-interview-consent-form";

export const Route = createFileRoute("/how-to-write-an-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
