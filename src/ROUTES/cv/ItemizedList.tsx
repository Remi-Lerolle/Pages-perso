import ListItem from "./ListItem"
import ListTitle from "./ListTitle"
import { isElement } from "../../utlis/helpers"

export default ( {list}: {list: Element} ) => {

	const title = Array.from( list.childNodes )
		.find( element => element.nodeName === 'title' );

	return isElement( title )
		? <ItemizedListWithTitle list={list} title={title}/>
		: <ItemizedListWithoutTitle list={list} />
}

function ItemizedListWithTitle( {list, title}: {list: Element, title: Element} ){
	return <figure>
		<ListTitle title={title}/>
		<ul>
			{
				Array.from( list.childNodes ).map(
					(element, index) => {
						if( isElement(element) ){
							if (  element.nodeName === 'title' ) {
								return '';
						}
						if (  element.nodeName === 'listitem' ) {
							return <ListItem listitem={element} key={index}/>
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
			if ( isElement(element) && element.nodeName === 'listitem' ){
				return <ListItem listitem={element} key={index} />
			}
		})
	}
	</ul>

}