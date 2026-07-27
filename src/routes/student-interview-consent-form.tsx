import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, headFor } from "@/components/ContentPage";
import { content } from "@/content/interview/student-interview-consent-form";

export const Route = createFileRoute("/student-interview-consent-form")({
  head: () => headFor(content),
  component: () => <ContentPage content={content} />,
});
