// app/entries/DeleteEntryButton.js
'use client';
import { useRouter } from 'next/navigation';

export default function DeleteEntryButton({ entryId }) {
  const router = useRouter();
  const handleDelete = async () => {
    const response = await fetch(`/api/workchecklist/${entryId}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      router.refresh();
    }
  };

  return (
    <button onClick={handleDelete}>Delete Entry</button>
  );
}
