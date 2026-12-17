export default ({uri}: {uri: Element}) => {
	return <a href={uri.textContent} >{uri.getAttribute('annotations')}{uri.textContent}</a>
}