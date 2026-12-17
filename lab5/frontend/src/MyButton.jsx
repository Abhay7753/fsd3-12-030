export default function MyButton({ children, onClick }) {
  return (
    <button className="my-button" type="button" onClick={onClick}>
      {children}
    </button>
  );
}
