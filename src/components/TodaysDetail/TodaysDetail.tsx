export type TodaysDetailProps = {
  title: string;
  value: number;
  valueSuffix: string;
  isMetric?: boolean;
};

const TodaysDetail = ({
  title,
  value,
  valueSuffix,
  isMetric = true,
}: TodaysDetailProps) => {
  return (
    <li className="p-5 bg-neutral-800 border-neutral-600 border rounded-xl">
      <p className="text-lg mb-6 text-neutral-200">{title}</p>
      <p className="text-2xl text-neutral-0">
        {value}
        {valueSuffix}
      </p>
    </li>
  );
};

export default TodaysDetail;
