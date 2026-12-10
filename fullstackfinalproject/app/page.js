import WorkForm from "./worktest/WorkForm";
import Temperature from "./temperature";
import DeleteEntryButton from "./deleteEntryButton";
import { getAllEntries } from "../model";
import Link from "next/link";
//to fix bug with Render 
export const dynamic = 'force-dynamic';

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
            <p><Link href={`/entries/${listitem.id}`}><button>View Entry</button></Link></p>
            <p><DeleteEntryButton entryId={listitem.id} /></p>
            <p><Link href={`/entries/${listitem.id}/edit`}><button>Edit Entry</button></Link></p>
            <hr />
          </div>
        ))}
        <Link href="/createEntry"><button>Create New Entry</button></Link>
        
      </article>

      <footer>
        <Temperature />
      </footer>
      
    </div>
  );
}
