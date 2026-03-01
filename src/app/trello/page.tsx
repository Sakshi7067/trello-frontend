
import TrelloBoard from "@/components/TrelloBoard";

export const metadata = {
  title: 'Trello Board',
};

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <TrelloBoard />
    </main>
  );
}
