type Props = {
  count: number;
};

export function Counter({ count }: Props) {
  return <h2>Count: {count}</h2>;
}
