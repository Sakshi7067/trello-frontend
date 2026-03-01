"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Card = {
  id: string;
  title: string;
  description?: string;
};

type Props = {
  card: Card;
  onDelete: (id: string) => void;
  onMoveLeft?: () => void;
  onMoveRight?: () => void;
};

export default function TrelloCard({ card, onDelete }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: "grab",
    background: "#e2e2e2",
    color: "#333",
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{card.title}</span>
        <button
          onMouseDown={(e) => e.stopPropagation()}
          onClick={() => onDelete(card.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
