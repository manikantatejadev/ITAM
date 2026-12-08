import React, { useState } from 'react';
import { Form, FormControl, Button } from 'react-bootstrap';
import { Save, X } from 'lucide-react';

const AssetForm = ({ asset, onSave, onClose, title }) => {
  const [formData, setFormData] = useState({
    name: asset?.name || '',
    type: asset?.type || 'Laptop',
    status: asset?.status || 'Active',
    serialNumber: asset?.serialNumber || '',
    assignedTo: asset?.assignedTo || '',
    department: asset?.department || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Form>
      <Form.Group controlId="formAssetName">
        <Form.Label className="form-label">Asset Name <span className="text-danger">*</span></Form.Label>
        <Form.Control 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
      </Form.Group>
      
      <Form.Group controlId="formAssetType">
        <Form.Label className="form-label">Type</Form.Label>
        <Form.Control 
          as="select" 
          name="type" 
          value={formData.type} 
          onChange={handleChange}
        >
          <option value="Laptop">Laptop</option>
          <option value="Desktop">Desktop</option>
          <option value="Printer">Printer</option>
          <option value="Workstation">Workstation</option>
          <option value="Server">Server</option>
          <option value="Mobile">Mobile Device</option>
        </Form.Control>
      </Form.Group>
      
      <Form.Group controlId="formAssetStatus">
        <Form.Label className="form-label">Status</Form.Label>
        <Form.Control 
          as="select" 
          name="status" 
          value={formData.status} 
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Retired">Retired</option>
          <option value="Assigned">Assigned</option>
        </Form.Control>
      </Form.Group>
      
      <Form.Group controlId="formSerialNumber">
        <Form.Label className="form-label">Serial Number</Form.Label>
        <Form.Control 
          type="text" 
          name="serialNumber" 
          value={formData.serialNumber} 
          onChange={handleChange} 
        />
      </Form.Group>
      
      <Form.Group controlId="formAssignedTo">
        <Form.Label className="form-label">Assigned To</Form.Label>
        <Form.Control 
          type="text" 
          name="assignedTo" 
          value={formData.assignedTo} 
          onChange={handleChange} 
        />
      </Form.Group>
      
      <Form.Group controlId="formDepartment">
        <Form.Label className="form-label">Department</Form.Label>
        <Form.Control 
          type="text" 
          name="department" 
          value={formData.department} 
          onChange={handleChange} 
        />
      </Form.Group>
      
      <div className="d-flex gap-2 mt-4">
        <Button 
          variant="secondary" 
          type="button" 
          onClick={onClose}
          className="flex-1"
        >
          <X className="me-2" /> Cancel
        </Button>
        <Button 
          variant="primary" 
          type="submit" 
          onClick={() => onSave(formData)}
          className="flex-1"
        >
          <Save className="me-2" /> {title}
        </Button>
      </div>
    </Form>
  );
};

export default AssetForm;