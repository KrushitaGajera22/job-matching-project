type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

function TextArea(props: Props) {
  return (
    <textarea
      {...props}
      rows={6}
      className="
        w-full
        rounded-lg
        border
        border-slate-300
        px-4
        py-3
        focus:border-blue-500
        focus:outline-none
      "
    />
  );
}

export default TextArea;
