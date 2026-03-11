import { EditorClient } from "@/components/editor/editor-client";

interface EditorPageProps {
  searchParams?: {
    prompt?: string | string[];
  };
}

export default function EditorPage({ searchParams }: EditorPageProps) {
  const initialPrompt = Array.isArray(searchParams?.prompt)
    ? searchParams?.prompt[0]
    : searchParams?.prompt;
  return <EditorClient initialPrompt={initialPrompt} />;
}
