export default function FileIcon({ file, className }) {
  const { Icon, color } = file
  return <Icon className={className} color={color} aria-hidden="true" />
}
