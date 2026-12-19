import ItemizedList from "./ItemizedList"
import Para from "./Para"
import { isElement } from "../../utlis/helpers"

export default ( {listitem}: {listitem: Element}) => {
	return <li>
		{
			Array.from ( listitem.childNodes ).map( (node, index) => {
				if ( isElement( node ) ){
					switch ( node.nodeName ){
						case 'simpara':
							return <Para para={ node } key={index}/>
						case 'simpara':
							return <ItemizedList list={ node } key={index}/>
					}
				}
			})
		}
		</li>
}