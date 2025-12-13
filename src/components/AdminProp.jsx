import React, { useState, useEffect } from 'react';
import './AdminProp.css';
import { 
  FiHome, FiTrash2, FiSend, FiEye, FiX, FiCheckCircle, FiXCircle, 
  FiClock, FiUser, FiMapPin, FiDollarSign, FiEdit
} from 'react-icons/fi';
import { propertiesAPI } from '../api';
import SuccessMessage from './SuccessMessage';

const AdminProp = ({ user }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, property: null });
  const [viewModal, setViewModal] = useState({ show: false, property: null });
  const [successMessage, setSuccessMessage] = useState({ show: false, message: '' });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await propertiesAPI.getAll();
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

  const handleDelete = (property) => {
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

  const handleForwardToCouncil = async (propertyId) => {
    try {
      const response = await propertiesAPI.forwardToCouncil(propertyId);
      if (response.success) {
        fetchProperties();
        setSuccessMessage({ show: true, message: 'Property forwarded to council successfully' });
      } else {
        setSuccessMessage({ show: true, message: response.message || 'Failed to forward property' });
      }
    } catch (err) {
      console.error('Error forwarding property:', err);
      setSuccessMessage({ show: true, message: 'Failed to forward property. Please try again.' });
    }
  };

  const handleView = (property) => {
    setViewModal({ show: true, property });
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
            <FiSend className="status-icon" />
            Forwarded to Council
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
    <div className="admin-prop">
      <div className="admin-prop-header">
        <h2 className="section-title">Property Management</h2>
        <span className="property-count">({properties.length} {properties.length === 1 ? 'property' : 'properties'})</span>
      </div>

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
          <p>No properties found</p>
        </div>
      ) : (
        <div className="properties-table-container">
          <table className="properties-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Landlord</th>
                <th>Location</th>
                <th>Price</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td className="property-title">{property.title}</td>
                  <td className="property-landlord">
                    <FiUser className="inline-icon" />
                    {property.fullName || property.username}
                  </td>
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
                    <span className={`payment-badge ${property.paymentStatus === 'paid' ? 'paid' : 'pending'}`}>
                      {property.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view-btn"
                        onClick={() => handleView(property)}
                        title="View Details"
                      >
                        <FiEye />
                      </button>
                      <button
                        className="action-btn forward-btn"
                        onClick={() => handleForwardToCouncil(property.id)}
                        title="Forward to Council"
                        disabled={property.status === 'forwarded_to_council' || property.status === 'approved'}
                      >
                        <FiSend />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(property)}
                        title="Delete"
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

      {/* View Property Modal */}
      {viewModal.show && (
        <ViewModal
          property={viewModal.property}
          onClose={() => setViewModal({ show: false, property: null })}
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
            This action cannot be undone. All property data will be permanently deleted.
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

// View Property Modal
const ViewModal = ({ property, onClose }) => {
  if (!property) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container view-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-wrapper view-icon-wrapper">
            <FiEye className="modal-icon" />
          </div>
          <h3 className="modal-title">Property Details</h3>
          <button className="modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>
        
        <div className="modal-body view-modal-body">
          <div className="property-detail-row">
            <span className="detail-label">Title:</span>
            <span className="detail-value">{property.title}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Description:</span>
            <span className="detail-value">{property.description || 'N/A'}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Location:</span>
            <span className="detail-value">{property.location}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Price:</span>
            <span className="detail-value">${parseFloat(property.price).toLocaleString()}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Type:</span>
            <span className="detail-value">{property.propertyType || 'N/A'}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Bedrooms:</span>
            <span className="detail-value">{property.bedrooms || 'N/A'}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Bathrooms:</span>
            <span className="detail-value">{property.bathrooms || 'N/A'}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Area:</span>
            <span className="detail-value">{property.area ? `${property.area} sq ft` : 'N/A'}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Landlord:</span>
            <span className="detail-value">{property.fullName || property.username}</span>
          </div>
          <div className="property-detail-row">
            <span className="detail-label">Status:</span>
            <span className="detail-value">{property.status}</span>
          </div>
          {property.picture && (
            <div className="property-detail-row">
              <span className="detail-label">Picture:</span>
              <span className="detail-value">
                <a href={property.picture} target="_blank" rel="noopener noreferrer">View Image</a>
              </span>
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          <button className="modal-btn cancel-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProp;

