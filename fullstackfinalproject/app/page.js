import WorkForm from "./worktest/WorkForm";
import { getAllEntries } from "../model";

export default async function Home() {
  const workchecklist = await getAllEntries();

  return (
    <div>
      <WorkForm />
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
            <hr />
          </div>
        ))}
      </article>
    </div>
  );
}
