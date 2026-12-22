export type ButtonProps = {
  title: string;
};

const Button = ({ title }: ButtonProps) => {
  return (
    <button className="bg-blue-500 py-3 max-h-14 w-full rounded-xl cursor-pointer font-medium text-xl md:w-auto md:px-6">
      {title}
    </button>
  );
};

export default Button;
