"use client";
import React, { useState } from "react";
import TrelloCard from "./TrelloCard";
import {
  closestCorners,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";

type Card = { id: string; title: string; description?: string };
type List = { id: string; title: string; cards: Card[] };

const initial: List[] = [
  {
    id: "list-1",
    title: "To Do",
    cards: [
      { id: "c1", title: "Design UI" },
      { id: "c2", title: "Set up API" },
    ],
  },
  {
    id: "list-2",
    title: "In Progress",
    cards: [{ id: "c3", title: "Implement auth" }],
  },
  { id: "list-3", title: "Done", cards: [{ id: "c4", title: "Project" }] },
];

function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function TrelloBoard() {
  const [lists, setLists] = useState<List[]>(initial);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setLists((prev) => {
      // Find which list the active card belongs to
      const activeList = prev.find((l) =>
        l.cards.some((c) => c.id === active.id),
      );
      const overList = prev.find((l) => l.cards.some((c) => c.id === over.id));

      if (!activeList || !overList || activeList !== overList) return prev;

      // Logic for reordering within the SAME list
      const oldIndex = activeList.cards.findIndex((c) => c.id === active.id);
      const newIndex = activeList.cards.findIndex((c) => c.id === over.id);

      return prev.map((l) =>
        l.id === activeList.id
          ? { ...l, cards: arrayMove(l.cards, oldIndex, newIndex) }
          : l,
      );
    });
  }

  function addCard(listId: string, title: string) {
    if (!title.trim()) return;
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? { ...l, cards: [...l.cards, { id: uid("card"), title }] }
          : l,
      ),
    );
  }

  function deleteCard(listId: string, cardId: string) {
    setLists((prev) =>
      prev.map((l) =>
        l.id === listId
          ? { ...l, cards: l.cards.filter((c) => c.id !== cardId) }
          : l,
      ),
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Board</h2>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          {lists.map((list, li) => (
            <div
              key={list.id}
              style={{
                width: 300,
                background: "#393b3e",
                padding: 12,
                borderRadius: 8,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 8 }}>
                {list.title}
              </div>
              <div>
                <SortableContext
                  items={list.cards.map((c) => c.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {list.cards.map((card) => (
                    <TrelloCard
                      key={card.id}
                      card={card}
                      onDelete={(id) => deleteCard(list.id, id)}
                    />
                  ))}
                </SortableContext>
              </div>
              <AddCardInput onAdd={(title) => addCard(list.id, title)} />
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  );
}

function AddCardInput({ onAdd }: { onAdd: (title: string) => void }) {
  const [value, setValue] = useState("");
  return (
    <div style={{ marginTop: 8 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a card"
        style={{
          width: "100%",
          padding: 8,
          borderRadius: 6,
          border: "1px solid #ddd",
        }}
      />
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button
          onClick={() => {
            onAdd(value);
            setValue("");
          }}
        >
          Add
        </button>
        <button onClick={() => setValue("")}>Clear</button>
      </div>
    </div>
  );
}
