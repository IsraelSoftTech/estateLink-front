import React, { useState, useEffect } from 'react';
import './LordProp.css';
import { 
  FiHome, FiTrash2, FiEdit, FiPlus, FiX, FiCheckCircle, FiXCircle, 
  FiClock, FiMapPin, FiDollarSign, FiUpload, FiFile, FiVideo, FiImage,
  FiSave, FiEye
} from 'react-icons/fi';
import { propertiesAPI } from '../api';
import SuccessMessage from './SuccessMessage';
import PaymentModal from './PaymentModal';

const LordProp = ({ user }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editProperty, setEditProperty] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, property: null });
  const [successMessage, setSuccessMessage] = useState({ show: false, message: '' });
  const [showPayment, setShowPayment] = useState(false);
  const [showPaymentSpinner, setShowPaymentSpinner] = useState(false);
  const [createdPropertyId, setCreatedPropertyId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    price: '',
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    picture: '',
    video: '',
    verificationDocument: ''
  });

  useEffect(() => {
    if (user?.id) {
      fetchProperties();
    }
  }, [user]);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await propertiesAPI.getByLandlord(user.id);
      if (response && response.success) {
        setProperties(response.data || []);
      } else {
        setError(response?.message || 'Failed to fetch properties');
        setProperties([]);
      }
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError(err.message || 'Failed to load properties. Please try again.');
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate video file size (max 5MB)
    if (field === 'video' && file.size > 5 * 1024 * 1024) {
      setSuccessMessage({ 
        show: true, 
        message: 'Video file size must be less than 5MB' 
      });
      return;
    }

    // Convert file to base64 for storage
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({
        ...prev,
        [field]: reader.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const propertyData = {
        ...formData,
        landlordId: user.id,
        price: parseFloat(formData.price),
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
        bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
        area: formData.area ? parseFloat(formData.area) : null
      };

      let response;
      if (editProperty) {
        response = await propertiesAPI.update(editProperty.id, propertyData);
      } else {
        response = await propertiesAPI.create(propertyData);
      }

      if (response.success) {
        if (!editProperty) {
          // Show success message and spinner, then payment modal after 3 seconds
          setSuccessMessage({ 
            show: true, 
            message: 'Property created successfully!' 
          });
          setCreatedPropertyId(response.data.id);
          setShowPaymentSpinner(true);
          
          setTimeout(() => {
            setShowPaymentSpinner(false);
            setShowPayment(true);
          }, 3000);
        } else {
          setSuccessMessage({ 
            show: true, 
            message: 'Property updated successfully' 
          });
        }
        
        resetForm();
        fetchProperties();
      } else {
        setSuccessMessage({ 
          show: true, 
          message: response.message || 'Failed to save property' 
        });
      }
    } catch (err) {
      console.error('Error saving property:', err);
      setSuccessMessage({ 
        show: true, 
        message: 'Failed to save property. Please try again.' 
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      location: '',
      price: '',
      propertyType: '',
      bedrooms: '',
      bathrooms: '',
      area: '',
      picture: '',
      video: '',
      verificationDocument: ''
    });
    setShowCreateForm(false);
    setEditProperty(null);
  };

  const handleEdit = (property) => {
    setFormData({
      title: property.title || '',
      description: property.description || '',
      location: property.location || '',
      price: property.price || '',
      propertyType: property.propertyType || '',
      bedrooms: property.bedrooms || '',
      bathrooms: property.bathrooms || '',
      area: property.area || '',
      picture: property.picture || '',
      video: property.video || '',
      verificationDocument: property.verificationDocument || ''
    });
    setEditProperty(property);
    setShowCreateForm(true);
  };

  const handleDelete = (property) => {
    if (property.status !== 'pending') {
      setSuccessMessage({ 
        show: true, 
        message: 'Cannot delete property that is not pending' 
      });
      return;
    }
    setDeleteModal({ show: true, property });
  };

  const confirmDelete = async () => {
    if (!deleteModal.property) return;
    
    try {
      const response = await propertiesAPI.delete(deleteModal.property.id);
      if (response.success) {
        fetchProperties();
        setDeleteModal({ show: false, property: null });
        setSuccessMessage({ show: true, message: 'Property deleted successfully' });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to delete property' });
      }
    } catch (err) {
      console.error('Error deleting property:', err);
      setSuccessMessage({ show: true, message: 'Failed to delete property. Please try again.' });
    }
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setCreatedPropertyId(null);
    fetchProperties();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return (
          <span className="status-badge approved">
            <FiCheckCircle className="status-icon" />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="status-badge rejected">
            <FiXCircle className="status-icon" />
            Rejected
          </span>
        );
      case 'forwarded_to_council':
        return (
          <span className="status-badge forwarded">
            <FiClock className="status-icon" />
            Under Review
          </span>
        );
      default:
        return (
          <span className="status-badge pending">
            <FiClock className="status-icon" />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="lord-prop">
      <div className="lord-prop-header">
        <h2 className="section-title">Property Management</h2>
        <button 
          className="create-property-btn"
          onClick={() => {
            resetForm();
            setShowCreateForm(true);
          }}
        >
          <FiPlus className="btn-icon" />
          Create Property
        </button>
      </div>

      {showCreateForm && (
        <div className="property-form-container">
          <div className="property-form-header">
            <h3 className="form-title">{editProperty ? 'Edit Property' : 'Create New Property'}</h3>
            <button className="close-form-btn" onClick={resetForm}>
              <FiX />
            </button>
          </div>
          
          <form className="property-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <FiHome className="label-icon" />
                  Property Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter property title"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FiMapPin className="label-icon" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter property location"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <FiFile className="label-icon" />
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="form-textarea"
                rows="3"
                placeholder="Enter property description"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <FiDollarSign className="label-icon" />
                  Price *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FiHome className="label-icon" />
                  Property Type
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">Select type</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="villa">Villa</option>
                  <option value="commercial">Commercial</option>
                  <option value="land">Land</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Bedrooms</label>
                <input
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  className="form-input"
                  min="0"
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bathrooms</label>
                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  className="form-input"
                  min="0"
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Area (sq ft)</label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  className="form-input"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <FiImage className="label-icon" />
                  Property Picture
                </label>
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'picture')}
                    className="file-input"
                    id="picture-upload"
                  />
                  <label htmlFor="picture-upload" className="file-upload-label">
                    <FiUpload className="upload-icon" />
                    {formData.picture ? 'Change Picture' : 'Upload Picture'}
                  </label>
                  {formData.picture && (
                    <span className="file-name">Picture selected</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FiVideo className="label-icon" />
                  Property Video (Max 5MB)
                </label>
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFileChange(e, 'video')}
                    className="file-input"
                    id="video-upload"
                  />
                  <label htmlFor="video-upload" className="file-upload-label">
                    <FiUpload className="upload-icon" />
                    {formData.video ? 'Change Video' : 'Upload Video'}
                  </label>
                  {formData.video && (
                    <span className="file-name">Video selected</span>
                  )}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <FiFile className="label-icon" />
                Verification Document
              </label>
              <div className="file-upload-wrapper">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleFileChange(e, 'verificationDocument')}
                  className="file-input"
                  id="doc-upload"
                />
                <label htmlFor="doc-upload" className="file-upload-label">
                  <FiUpload className="upload-icon" />
                  {formData.verificationDocument ? 'Change Document' : 'Upload Document'}
                </label>
                {formData.verificationDocument && (
                  <span className="file-name">Document selected</span>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                <FiSave className="btn-icon" />
                {editProperty ? 'Update Property' : 'Create Property'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner-small"></div>
          <p>Loading properties...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <FiXCircle className="error-icon" />
          <p>{error}</p>
          <button onClick={fetchProperties} className="retry-button">Retry</button>
        </div>
      ) : properties.length === 0 ? (
        <div className="empty-state">
          <FiHome className="empty-icon" />
          <p>No properties found. Create your first property!</p>
        </div>
      ) : (
        <div className="properties-table-container">
          <table className="properties-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td className="property-title">{property.title}</td>
                  <td className="property-location">
                    <FiMapPin className="inline-icon" />
                    {property.location}
                  </td>
                  <td className="property-price">
                    <FiDollarSign className="inline-icon" />
                    {parseFloat(property.price).toLocaleString()}
                  </td>
                  <td>{getStatusBadge(property.status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleEdit(property)}
                        title="Edit"
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(property)}
                        title="Delete"
                        disabled={property.status !== 'pending'}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <DeleteModal
          property={deleteModal.property}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModal({ show: false, property: null })}
        />
      )}

      {/* Payment Spinner */}
      {showPaymentSpinner && (
        <div className="payment-spinner-overlay">
          <div className="payment-spinner-container">
            <div className="payment-spinner-large"></div>
            <p className="spinner-text">Preparing payment...</p>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <PaymentModal
          propertyId={createdPropertyId}
          onSuccess={handlePaymentSuccess}
          onClose={() => {
            setShowPayment(false);
            setCreatedPropertyId(null);
          }}
        />
      )}

      {/* Success Message */}
      {successMessage.show && (
        <SuccessMessage
          message={successMessage.message}
          onClose={() => setSuccessMessage({ show: false, message: '' })}
        />
      )}
    </div>
  );
};

// Delete Confirmation Modal
const DeleteModal = ({ property, onConfirm, onCancel }) => {
  if (!property) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-wrapper delete-icon-wrapper">
            <FiTrash2 className="modal-icon" />
          </div>
          <h3 className="modal-title">Delete Property</h3>
          <button className="modal-close" onClick={onCancel}>
            <FiX />
          </button>
        </div>
        
        <div className="modal-body">
          <p className="modal-message">
            Are you sure you want to delete <strong>{property.title}</strong>?
          </p>
          <p className="modal-warning">
            This action cannot be undone.
          </p>
        </div>
        
        <div className="modal-footer">
          <button className="modal-btn cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="modal-btn delete-btn-modal" onClick={onConfirm}>
            <FiTrash2 className="btn-icon" />
            Delete Property
          </button>
        </div>
      </div>
    </div>
  );
};

export default LordProp;

