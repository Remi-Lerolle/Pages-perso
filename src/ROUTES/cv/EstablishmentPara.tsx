import Uri from "./Uri";
import { isElement } from "../../utlis/helpers";

export default ( {establishment}: {establishment: Element} ) => {

	/* TO DO:
		 Merge this component with para
	*/
	return <p className="history__establishment">
		{	Array.from( establishment.childNodes )
				.map( (node, nodeI) => {
					if( node.nodeType === 3 ){
						return node.textContent;
					}
					if( isElement( node )&& node.nodeName === "uri"){
						return <Uri uri={ node } key={ `uri-${nodeI}` }/>
					}
			})
		} 
	</p>
}