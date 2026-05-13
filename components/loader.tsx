export default function Loader({ size = 48 }: { size?: number }) {
  return <img src="/loader.svg" alt="Loader" width={size} height={size} />;
}
