import React from "react";
import { useSelector } from "react-redux";
import { ItemTypes } from "./ItemTypes";

// For later migration to typescript
// Items are the draggable elements
// They pass information to the drag or drop hook
const itemDescription = ["#", "type", "clientOffset", "last action", "children"];

export function DisplayStateAsTable() {
	const listOfWidgets = useSelector((state) => state.listOfWidgets.value)

	return <table>
		<thead>
			<tr className="headFirst">
				<th colSpan={5}>Redux State</th>
			</tr>
			<tr className="headLast">
				{
					itemDescription.map(key =>
						<th key={`th-${key}`}>{key}</th>)
				}
			</tr>
		</thead>
		<tbody>
			{listOfWidgets.length
				? listOfWidgets.map((dropped, droppedIndex) => (
					<tr key={`tr-${droppedIndex}`}>
						<td>{droppedIndex}</td>
						{
							Object.keys(dropped).map((droppedKey, droppedIndex) => {
								if (droppedKey === "type" || droppedKey === "action") {
									return <td key={droppedIndex} >{dropped[droppedKey]}</td>
								}
								else if (droppedKey === "clientOffset") {
									return <td key={`${droppedIndex}-clientOffset`} >
										<p>x: {dropped.clientOffset.x.toFixed(2)}</p>
										<p>y: {dropped.clientOffset.y.toFixed(2)}</p>
									</td>
								} else if (droppedKey === "children") {
									return <td key={`${droppedIndex}-children`}  >
										<ol>
											{
												dropped.children.map(
													(child, childIndex) =>
														<li key={`${droppedIndex}-children-${childIndex}`}>{ItemTypes[child.type]}</li>
												)
											}
										</ol>
									</td>
								}
								return <></>
							}
							)
						}
					</tr>
				))
				: <tr><td colSpan="6">empty state : drag and drop item to the layout</td></tr>
			}
		</tbody>
	</table>
}