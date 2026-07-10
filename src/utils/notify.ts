import { toast, type ToastOptions } from "react-toastify";

const options: ToastOptions = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

export function showSuccess(message: string) {
  toast.success(message, options);
}

export function showError(message: string) {
  toast.error(message, options);
}

export function showWarning(message: string) {
  toast.warning(message, options);
}

export function showInfo(message: string) {
  toast.info(message, options);
}
