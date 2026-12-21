export type ButtonProps = {
  title: string;
};

const Button = ({ title }: ButtonProps) => {
  return (
    <button className="bg-blue-500 py-4 w-full rounded-xl cursor-pointer font-medium text-xl">
      {title}
    </button>
  );
};

export default Button;
