import ItemizedList from "./ItemizedList"
import Para from "./Para"

export default ( {listitem}: {listitem: Element}) => {
	return <li>
		{
			Array.from ( listitem.childNodes ).map( (node, index) => {

				if ( node.nodeType === 1){

					if ( node.nodeName === 'simpara'){
						return <Para para={(node as Element)} key={index}/>
					}

					if ( node.nodeName === 'itemizedlist'){
						return <ItemizedList list={(node as Element)} key={index}/>
					}
				}
			} )
		}
		</li>
}