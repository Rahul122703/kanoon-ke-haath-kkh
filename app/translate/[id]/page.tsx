"use client";

import { getServerSession } from "next-auth";
import { authOption } from "@/lib/auth";
import TranslationEditor from "../../../components/translationEditor/TranslationEditor";
import { useParams } from "next/navigation";

export default function Page() {
  const { id } = useParams();
  console.log("id");
  console.log(id);
  return <TranslationEditor blogId={id} />;
}
