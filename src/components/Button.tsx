interface Props {
  children: string;
  onClick: () => void;
  color?: "primary" | "secondary" | "danger";
}
const Button = ({ children, onClick, color = "primary" }: Props) => {
  return (
    <div>
      <button className={"btn btn-" + color} onClick={onClick}>
        {children}
      </button>
    </div>
  );
};

export default Button;
