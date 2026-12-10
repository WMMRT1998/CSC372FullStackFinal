import WorkForm from "../worktest/WorkForm";
import { getAllEntries } from "../../model";
import Link from "next/link";

export default async function Home() {
  const workchecklist = await getAllEntries();

  return (
    <div>
      <h1>Create Work Checklist Entry</h1>
      <WorkForm />
    </div>
  );
}
