interface SampleProps {
  name?: string
}

export function Sample(props: SampleProps) {
  const name = props.name ?? "John"

  return <p data-testid="greetings">Hello world, {name}!</p>
}
