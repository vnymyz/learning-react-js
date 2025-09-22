// Alert Component
// Daripada kita mendefinisikan function dan export in
// kita bisa pake shortcut

import { ReactNode } from "react";

// dengan menggunakan children kita bisa nerusin text kita yg di app sebagai child
interface Props {
  children: ReactNode;
  onClose: () => void;
}

const Alert = ({ children, onClose }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">
      {children}
      {/* Ambil dari bootstrap yg button close ini */}
      {/* https://getbootstrap.com/docs/5.3/components/alerts/#dismissing */}
      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alert;
