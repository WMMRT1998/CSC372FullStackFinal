import WorkForm from "./worktest/WorkForm";
import { getAllEntries } from "../model";
import Link from "next/link";

export default async function Home() {
  const workchecklist = await getAllEntries();

  return (
    <div>
      <h1>Work Checklist Entries</h1>
      <article>
        {workchecklist.map((listitem) => (
          <div key={listitem.id}>
            <p>
              {listitem.teamleader} on {listitem.date instanceof Date
                ? listitem.date.toLocaleDateString("en-US")
                : listitem.date}
            </p>
            <p>Crew: {listitem.crew}</p>
            <p>Press: {listitem.press}</p>
            <Link href={`/entries/${listitem.id}`}><button>View Entry</button></Link>

            <hr />
          </div>
        ))}
        <Link href="/createEntry"><button>Create New Entry</button></Link>
      </article>
    </div>
  );
}
