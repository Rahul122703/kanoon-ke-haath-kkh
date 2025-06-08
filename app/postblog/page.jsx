import { getServerSession } from "next-auth";
import { authOption } from "@/lib/auth";
import EditorPage from "@/components/QuillEditor/QuillEditor";

export default async function ChapterEditorWrapper() {
  const session = await getServerSession(authOption);
  return <EditorPage userId={session.user.user_id} />;
}
