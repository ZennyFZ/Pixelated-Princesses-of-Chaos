interface Props {
  title: string;
  description: string;
}

export const Metadata = ({ title, description }: Props) => {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
    </>
  );
};
