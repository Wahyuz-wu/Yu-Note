import React from "react";

function ArchiveButton({id, onArchive, isArchived}) {
  return (
    <button className="archive-btn" onClick={() => onArchive(id)}>{isArchived ? "Pindahkan" : "Arsipkan"}</button>
  );
}

export default ArchiveButton;