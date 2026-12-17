import Uri from "./Uri";

export default ( {establishment}: {establishment: Element} ) => {

	/* TO DO:
		 Merge this component with para
	*/
	return <p className="history__establishment">
		{	Array.from( establishment.childNodes )
				.map( node => {
					if( node.nodeType === 3 ){
						return node.textContent;
					}
					if( node.nodeType === 1 ){
						if( node.nodeName === "uri"){
							return <Uri uri={node as Element}/>
						}
					}
			})
		} 
	</p>
}