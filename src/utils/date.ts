export const formatDate = (date: Date | string) => {
  const formatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return formatter.format(new Date(date));
};
