export function isElement(node: Node | undefined): node is Element{
	return node?.nodeType === Node.ELEMENT_NODE;
}
