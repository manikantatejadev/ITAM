import React from 'react';
import { Table as BootstrapTable } from 'react-bootstrap';
import { Edit, Trash, Eye } from 'lucide-react';

const AssetTable = ({ assets }) => {
  const [editing, setEditing] = React.useState(null);
  const [formData, setFormData] = React.useState({
    name: '',
    type: 'Laptop',
    status: 'Active',
    serialNumber: '',
    assignedTo: '',
    department: '',
  });

  const handleSave = async (id) => {
    try {
      const response = await fetch(`/api/assets/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setAssets(prev => prev.map(a => a.id === id ? data : a));
      setEditing(null);
      setFormData({
        name: '',
        type: 'Laptop',
        status: 'Active',
        serialNumber: '',
        assignedTo: '',
        department: '',
      });
    } catch (err) {
      console.error('Error updating asset:', err);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      try {
        await fetch(`/api/assets/${id}`, { method: 'DELETE' });
        setAssets(prev => prev.filter(a => a.id !== id));
      } catch (err) {
        console.error('Error deleting asset:', err);
      }
    }
  };

  return (
    <BootstrapTable striped bordered hover>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>#</TableHeaderCell>
          <TableHeaderCell>Asset Name</TableHeaderCell>
          <TableHeaderCell>Type</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Serial Number</TableHeaderCell>
          <TableHeaderCell>Assigned To</TableHeaderCell>
          <TableHeaderCell>Department</TableHeaderCell>
          <TableHeaderCell>Actions</TableHeaderCell>
        </TableRow>
      </TableHeader>
      
      {assets.map((asset, index) => (
        <TableRow key={asset.id}>
          <TableCell>{index + 1}</TableCell>
          <TableCell>
            <a href={`/assets/${asset.id}`} className="text-progress-blue hover:underline">
              {asset.name}
            </a>
          </TableCell>
          <TableCell>{asset.type}</TableCell>
          <TableCell>
            <span className={`badge bg-${asset.status === 'Active' ? 'success' : 'danger'}`}>
              {asset.status}
            </span>
          </TableCell>
          <TableCell>{asset.serialNumber}</TableCell>
          <TableCell>{asset.assignedTo}</TableCell>
          <TableCell>{asset.department}</TableCell>
          <TableCell>
            <div className="btn-group btn-group-sm">
              <button
                onClick={() => setEditing(asset.id)}
                title="Edit"
                className="btn btn-outline-primary btn-sm"
              >
                <Edit />
              </button>
              <button
                onClick={() => handleDelete(asset.id)}
                title="Delete"
                className="btn btn-outline-danger btn-sm"
              >
                <Trash />
              </button>
              <button
                onClick={() => setEditing(asset.id)}
                title="View"
                className="btn btn-outline-secondary btn-sm"
              >
                <Eye />
              </button>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </BootstrapTable>
  );
};

// Table sub-components
const TableHeader = ({ children }) => <thead>{children}</thead>;
const TableRow = ({ children }) => <tr>{children}</tr>;
const TableHeaderCell = ({ children }, index) => (
  <th 
    key={index} 
    className="text-left font-medium text-gray-600 px-6 py-3 border-b"
  >
    {children}
  </th>
);
const TableCell = ({ children }, index) => (
  <td 
    key={index} 
    className="px-6 py-4 border-b text-sm text-gray-500"
  >
    {children}
  </td>
);

export default AssetTable;