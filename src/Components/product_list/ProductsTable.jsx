import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { Link } from "react-router";

const ProductsTable = ({ products, deleteProduct }) => {
  return (
    <div>
      <Table striped bordered>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.description}</td>
              <td>${p.price}</td>
              <td>
                <div className="d-flex gap-2">
                  <Link to={`/products/show/${p.id}`}>Show</Link>
                  <Link to={`/products/edit/${p.id}`}>Edit</Link>
                  <Button
                    onClick={() => {
                      deleteProduct(p.id);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ProductsTable;
