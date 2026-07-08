import { useState } from "react";
import Modal from "./component/Modal";
import RefoundCommuterPassMemo from "./RefoundCommuterPassMemo";

export default function RefoundCommuterPassMemoOpener() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          cursor: "pointer",
          width: "200px",
          borderRadius: "4px",
          background: "#fff",
          textAlign: "center",
        }}
        onClick={() => setOpen(true)}
      >
        メモを開く
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <RefoundCommuterPassMemo />
      </Modal>
    </>
  );
}