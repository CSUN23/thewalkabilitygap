export default function TableauMap({ src, title }) {
  return (
    <div className="tableauWrap">
      <iframe
        src={`${src}?:embed=y&:showVizHome=no&:toolbar=yes`}
        title={title}
        loading="lazy"
        allowFullScreen
      />
    </div>
  )
}