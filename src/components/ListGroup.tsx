import { MouseEvent } from "react";

function ListGroup() {
  const items = ["Pune", "Mumbai", "Nashik", "Indore"];

  // Event Handler
  const handleClick = (event: MouseEvent) => console.log(event);
  // items = [];
  return (
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li className="list-group-item" key={item} onClick={handleClick}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
