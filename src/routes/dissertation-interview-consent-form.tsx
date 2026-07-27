import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/dissertation-interview-consent-form";

export const Route = createFileRoute("/dissertation-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
