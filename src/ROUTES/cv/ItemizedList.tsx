import ListItem from "./ListItem"
import ListTitle from "./ListTitle"
import Para from "./Para"

export default ( {list}: {list: Element} ) => {

	const title = Array.from( list.childNodes )
		.find( 
			element => element.nodeType === 1 && element.nodeName === 'title' 
	)

	return title
		? <ItemizedListWithTitle list={list} title={title as Element}/>
		: <ItemizedListWithoutTitle list={list} />

}

function ItemizedListWithTitle( {list, title}: {list: Element, title: Element} ){
	return <figure>
		<ListTitle title={title}/>
		<ul>
			{
				Array.from( list.childNodes ).map(
					(element, index) => {
						if( element.nodeType === 1 ){
							if (  element.nodeName === 'title' ) {
								return '';
						}
						if (  element.nodeName === 'listitem' ) {
							return <ListItem listitem={element as Element} key={index}/>
						}
					}
				})
			}
		</ul>
	</figure>
}

function ItemizedListWithoutTitle( {list}: {list: Element} ){

	return <ul>
	{
		Array.from( list.childNodes ).map( (element, index) => {			
			if ( element.nodeType === 1 ){
				if( element.nodeName === 'listitem' ){
					return <ListItem listitem={(element as Element)} key={index} />
				} 
			}
		} )
	}
	</ul>

}