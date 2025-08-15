import React from "react";
import { Modal, Button } from "antd";

const ConfirmationModal = ({
  isOpen,
  title = "Konfirmasi",
  message = "Apakah Anda yakin?",
  onConfirm,
  onCancel,
  confirmText = "Ya",
  cancelText = "Batal",
}) => {
  return (
    <Modal
      title={title}
      open={isOpen}
      onCancel={onCancel}
      footer={null}
    >
      <p>{message}</p>
      <div className="flex justify-end gap-2 mt-4">
        <Button onClick={onCancel}>{cancelText}</Button>
        <Button danger type="primary" onClick={onConfirm}>
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
