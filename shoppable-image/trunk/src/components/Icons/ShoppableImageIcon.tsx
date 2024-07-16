interface ShoppableImageProps {
  style?: React.CSSProperties
}

const ShoppableImage: React.FC<ShoppableImageProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" {...props}>
    <path d="M1.25 0h15.5C17.44 0 18 .56 18 1.25v15.5c0 .69-.56 1.25-1.25 1.25H1.25C.56 18 0 17.44 0 16.75V1.25C0 .56.56 0 1.25 0ZM16 16V2H2v14h14ZM7.5 5c0-.82-.67-1.5-1.5-1.5S4.5 4.18 4.5 5 5.18 6.5 6 6.5 7.5 5.82 7.5 5ZM15 4v10c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1V7c2 0 1.68 1.91 3.68 1.91s3-5 8.32-4.91Zm-.88 5.14c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5 1.5.68 1.5 1.5 1.5 1.5-.68 1.5-1.5Zm-3 3c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5 1.5.68 1.5 1.5 1.5 1.5-.68 1.5-1.5Z" />
  </svg>
)

export default ShoppableImage