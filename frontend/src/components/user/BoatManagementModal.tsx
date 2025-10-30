import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import apiService from '../../services/apiService';

interface BoatManagementModalProps {
  onClose: () => void;
}

interface BoatFormData {
  boatName: string;
  boatType: string;
  registrationNumber: string;
  length: number;
  manufacturer: string;
  model: string;
  year: number;
  engineType: string;
  fuelType: string;
  maxCapacity: number;
  description?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  category: 'boat-photo' | 'registration' | 'insurance' | 'license';
}

export const BoatManagementModal: React.FC<BoatManagementModalProps> = ({ onClose }) => {
  const [activeSection, setActiveSection] = useState<'details' | 'photos' | 'documents'>('details');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [boatPhotos, setBoatPhotos] = useState<UploadedFile[]>([]);
  const [documents, setDocuments] = useState<UploadedFile[]>([]);
  const [currentBoat, setCurrentBoat] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<BoatFormData>();

  // Load existing boat data on mount
  useEffect(() => {
    loadBoatData();
  }, []);

  // Watch for currentBoat changes to enable/disable photo upload
  useEffect(() => {
    console.log('Current boat changed:', currentBoat ? currentBoat._id : 'No boat');
  }, [currentBoat]);

  const loadBoatData = async () => {
    try {
      const response = await apiService.getUserBoats();
      if (response.success && response.data.length > 0) {
        const boat = response.data[0]; // Get the first boat for now
        setCurrentBoat(boat);
        
        // Populate form with existing data
        setValue('boatName', boat.boatName || '');
        setValue('boatType', boat.boatType || '');
        setValue('registrationNumber', boat.registrationNumber || '');
        setValue('length', boat.length || 0);
        setValue('manufacturer', boat.manufacturer || '');
        setValue('model', boat.model || '');
        setValue('year', boat.year || 0);
        setValue('engineType', boat.engineType || 'outboard');
        setValue('fuelType', boat.fuelType || 'gasoline');
        setValue('maxCapacity', boat.maxCapacity || 0);
        setValue('description', boat.description || '');

        // Load existing photos and documents
        if (boat.photos) {
          const photos = boat.photos.map((photo: any) => ({
            id: photo._id,
            name: photo.originalName,
            type: photo.mimetype,
            size: photo.size,
            url: apiService.getFileUrl(photo.filename, 'photos'),
            category: 'boat-photo' as const
          }));
          setBoatPhotos(photos);
        }

        if (boat.documents) {
          const allDocs: UploadedFile[] = [];
          ['registration', 'insurance', 'license'].forEach(category => {
            if (boat.documents[category]) {
              boat.documents[category].forEach((doc: any) => {
                allDocs.push({
                  id: doc._id,
                  name: doc.originalName,
                  type: doc.mimetype,
                  size: doc.size,
                  url: apiService.getFileUrl(doc.filename, 'documents'),
                  category: category as any
                });
              });
            }
          });
          setDocuments(allDocs);
        }
      }
    } catch (error: any) {
      console.error('Failed to load boat data:', error);
    }
  };

  const onSubmit = async (data: BoatFormData) => {
    setIsSubmitting(true);
    try {
      console.log('Submitting boat data:', data);
      
      // Clean up the data - remove empty strings and ensure proper types
      const cleanData = {
        ...data,
        length: Number(data.length) || 0,
        year: data.year ? Number(data.year) : undefined,
        maxCapacity: data.maxCapacity ? Number(data.maxCapacity) : undefined,
        manufacturer: data.manufacturer || undefined,
        model: data.model || undefined,
        engineType: data.engineType || undefined,
        fuelType: data.fuelType || undefined,
        description: data.description || undefined
      };
      
      console.log('Cleaned boat data:', cleanData);
      
      let response;
      if (currentBoat) {
        // Update existing boat
        console.log('Updating existing boat:', currentBoat._id);
        response = await apiService.updateBoat(currentBoat._id, cleanData);
        // Update the current boat state with the response data
        setCurrentBoat(response.data);
      } else {
        // Create new boat
        console.log('Creating new boat');
        response = await apiService.createBoat(cleanData);
        console.log('New boat created:', response.data);
        setCurrentBoat(response.data);
      }
      
      toast.success(response.message || 'Boat information saved successfully!');
      console.log('Current boat after save:', response.data);
    } catch (error: any) {
      console.error('Boat submission error:', error);
      console.error('Error response:', error.response?.data);
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.errors?.[0]?.msg || 
                          'Failed to save boat information';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      toast.error('No files selected');
      return;
    }

    if (!currentBoat) {
      toast.error('Please save boat details first before uploading photos');
      return;
    }

    // Validate file types and sizes
    const validFiles = Array.from(files).filter(file => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!validTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid image format`);
        return false;
      }

      if (file.size > maxSize) {
        toast.error(`${file.name} is too large. Maximum size is 10MB`);
        return false;
      }

      return true;
    });

    if (validFiles.length === 0) {
      return;
    }

    setIsUploading(true);
    try {
      console.log('Uploading photos for boat:', currentBoat._id);
      console.log('Number of valid files:', validFiles.length);
      
      // Create FileList from valid files
      const fileList = new DataTransfer();
      validFiles.forEach(file => fileList.items.add(file));
      
      const response = await apiService.uploadBoatPhotos(currentBoat._id, fileList.files);
      console.log('Upload response:', response);
      
      // Add new photos to the display
      const newPhotos = response.data.photos.map((photo: any) => ({
        id: photo._id || Date.now().toString() + Math.random(),
        name: photo.originalName,
        type: photo.mimetype,
        size: photo.size,
        url: apiService.getFileUrl(photo.filename, 'photos'),
        category: 'boat-photo' as const
      }));
      
      setBoatPhotos(prev => [...prev, ...newPhotos]);
      toast.success(response.message || `${newPhotos.length} photo(s) uploaded successfully!`);
    } catch (error: any) {
      console.error('Photo upload error:', error);
      console.error('Error details:', error.response?.data);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to upload photos';
      toast.error(errorMessage);
    } finally {
      setIsUploading(false);
      // Clear the input
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  const handleDocumentUpload = async (files: FileList, category: 'registration' | 'insurance' | 'license') => {
    if (!files || !currentBoat) {
      if (!currentBoat) {
        toast.error('Please save boat details first before uploading documents');
      }
      return;
    }

    setIsUploading(true);
    try {
      const response = await apiService.uploadBoatDocuments(currentBoat._id, files, category);
      
      // Add new documents to the display
      const newDocuments = response.data.documents.map((doc: any) => ({
        id: doc._id || Date.now().toString() + Math.random(),
        name: doc.originalName,
        type: doc.mimetype,
        size: doc.size,
        url: apiService.getFileUrl(doc.filename, 'documents'),
        category
      }));
      
      setDocuments(prev => [...prev, ...newDocuments]);
      toast.success(response.message || 'Documents uploaded successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to upload documents');
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = async (id: string, type: 'photo' | 'document', category?: string) => {
    if (!currentBoat) return;

    try {
      if (type === 'photo') {
        await apiService.deleteBoatPhoto(currentBoat._id, id);
        setBoatPhotos(prev => prev.filter(photo => photo.id !== id));
        toast.success('Photo deleted successfully');
      } else if (category) {
        await apiService.deleteBoatDocument(currentBoat._id, id, category);
        setDocuments(prev => prev.filter(doc => doc.id !== id));
        toast.success('Document deleted successfully');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete file');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const sections = [
    { id: 'details' as const, name: 'Boat Details', icon: '🛥️' },
    { id: 'photos' as const, name: 'Photos', icon: '📸' },
    { id: 'documents' as const, name: 'Documents', icon: '📋' }
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50,
      backdropFilter: 'blur(8px)',
      padding: '1rem'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '1.5rem',
        width: '100%',
        maxWidth: '50rem',
        maxHeight: '90vh',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2rem',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{
                fontSize: '1.875rem',
                fontWeight: '700',
                margin: '0 0 0.5rem 0'
              }}>
                🛥️ Boat Management
              </h3>
              <p style={{
                opacity: 0.9,
                margin: 0,
                fontSize: '1rem'
              }}>
                Manage your boat information
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: '0.75rem',
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                borderRadius: '0.75rem',
                cursor: 'pointer',
                color: 'white',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Section Navigation */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            marginTop: '1.5rem'
          }}>
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  background: activeSection === section.id 
                    ? 'rgba(255, 255, 255, 0.3)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== section.id) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== section.id) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }
                }}
              >
                <span>{section.icon}</span>
                {section.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{
          padding: '2rem',
          maxHeight: '60vh',
          overflowY: 'auto'
        }}>
          {activeSection === 'details' && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                {/* Boat Name */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Boat Name *
                  </label>
                  <input
                    {...register('boatName', { required: 'Boat name is required' })}
                    type="text"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="Enter boat name"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                  {errors.boatName && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.boatName.message}
                    </p>
                  )}
                </div>

                {/* Registration Number */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Registration Number *
                  </label>
                  <input
                    {...register('registrationNumber', { required: 'Registration number is required' })}
                    type="text"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="e.g., CF 1234 AB"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                  {errors.registrationNumber && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.registrationNumber.message}
                    </p>
                  )}
                </div>

                {/* Boat Type */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Boat Type *
                  </label>
                  <select
                    {...register('boatType', { required: 'Boat type is required' })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      background: 'white',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  >
                    <option value="">Select boat type</option>
                    <option value="motorboat">Motorboat</option>
                    <option value="sailboat">Sailboat</option>
                    <option value="yacht">Yacht</option>
                    <option value="pontoon">Pontoon</option>
                    <option value="fishing">Fishing Boat</option>
                    <option value="speedboat">Speedboat</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.boatType && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.boatType.message}
                    </p>
                  )}
                </div>

                {/* Length */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Length (feet) *
                  </label>
                  <input
                    {...register('length', { 
                      required: 'Length is required',
                      valueAsNumber: true,
                      min: { value: 1, message: 'Length must be greater than 0' }
                    })}
                    type="number"
                    step="0.1"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="e.g., 25.5"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                  {errors.length && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.length.message}
                    </p>
                  )}
                </div>

                {/* Manufacturer */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Manufacturer
                  </label>
                  <input
                    {...register('manufacturer')}
                    type="text"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="e.g., Sea Ray, Boston Whaler"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                </div>

                {/* Model */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Model
                  </label>
                  <input
                    {...register('model')}
                    type="text"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="Enter model name"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                </div>

                {/* Year */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Year
                  </label>
                  <input
                    {...register('year', {
                      valueAsNumber: true,
                      min: { value: 1900, message: 'Year must be after 1900' },
                      max: { value: new Date().getFullYear() + 1, message: 'Year cannot be in the future' }
                    })}
                    type="number"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="e.g., 2020"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                  {errors.year && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.year.message}
                    </p>
                  )}
                </div>

                {/* Engine Type */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Engine Type
                  </label>
                  <select
                    {...register('engineType')}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      background: 'white',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  >
                    <option value="">Select engine type</option>
                    <option value="inboard">Inboard</option>
                    <option value="outboard">Outboard</option>
                    <option value="sterndrive">Sterndrive</option>
                    <option value="jet">Jet Engine</option>
                    <option value="electric">Electric</option>
                    <option value="sail">Sail Only</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Fuel Type */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Fuel Type
                  </label>
                  <select
                    {...register('fuelType')}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      background: 'white',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  >
                    <option value="">Select fuel type</option>
                    <option value="gasoline">Gasoline</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Max Capacity */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '0.5rem'
                  }}>
                    Max Capacity (people)
                  </label>
                  <input
                    {...register('maxCapacity', {
                      valueAsNumber: true,
                      min: { value: 1, message: 'Capacity must be at least 1' }
                    })}
                    type="number"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      transition: 'border-color 0.3s ease'
                    }}
                    placeholder="e.g., 8"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                  />
                  {errors.maxCapacity && (
                    <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#ef4444' }}>
                      {errors.maxCapacity.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginTop: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  Description
                </label>
                <textarea
                  {...register('description')}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    fontSize: '0.875rem',
                    resize: 'vertical',
                    transition: 'border-color 0.3s ease'
                  }}
                  placeholder="Optional description of your boat..."
                  onFocus={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Submit Button - inside form for proper handling */}
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '0.75rem 2rem',
                    background: isSubmitting 
                      ? '#9ca3af' 
                      : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(16, 185, 129, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <svg style={{ width: '1rem', height: '1rem', animation: 'spin 1s linear infinite' }} fill="none" viewBox="0 0 24 24">
                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <span>💾</span>
                      Save Boat Information
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {activeSection === 'photos' && (
            <div>
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem'
                }}>
                  Boat Photos
                </h4>
                <p style={{
                  color: '#6b7280',
                  fontSize: '0.875rem',
                  marginBottom: '1.5rem'
                }}>
                  Upload photos of your boat. These will be displayed in booking listings and help users identify your vessel.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <button
                    onClick={() => photoInputRef.current?.click()}
                    disabled={isUploading || !currentBoat}
                    style={{
                      padding: '1rem 1.5rem',
                      background: isUploading || !currentBoat 
                        ? '#9ca3af' 
                        : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: isUploading || !currentBoat ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!isUploading && currentBoat) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(59, 130, 246, 0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {isUploading ? (
                      <>
                        <svg style={{ width: '1rem', height: '1rem', animation: 'spin 1s linear infinite' }} fill="none" viewBox="0 0 24 24">
                          <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 818-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <span>📸</span>
                        {currentBoat ? 'Upload Photos' : 'Save Boat Details First'}
                      </>
                    )}
                  </button>

                  {!currentBoat && (
                    <div style={{
                      padding: '0.75rem 1rem',
                      background: '#fef3cd',
                      border: '1px solid #f59e0b',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      color: '#92400e',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span>⚠️</span>
                      Please save your boat information first in the "Boat Details" tab
                    </div>
                  )}
                </div>

                <input
                  ref={photoInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
              </div>

              {/* Photo Grid */}
              {boatPhotos.length > 0 && (
                <div>
                  <h5 style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span>🖼️</span>
                    Uploaded Photos ({boatPhotos.length})
                  </h5>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {boatPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        style={{
                          position: 'relative',
                          borderRadius: '1rem',
                          overflow: 'hidden',
                          border: '2px solid #e5e7eb',
                          background: 'white',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-4px)';
                          e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                        }}
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          style={{
                            width: '100%',
                            height: '160px',
                            objectFit: 'cover'
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        
                        <div style={{
                          padding: '1rem'
                        }}>
                          <h6 style={{
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#374151',
                            margin: '0 0 0.5rem 0',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                            {photo.name}
                          </h6>
                          
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.75rem',
                            color: '#6b7280'
                          }}>
                            <span>{formatFileSize(photo.size)}</span>
                            <span style={{
                              padding: '0.25rem 0.5rem',
                              background: '#f3f4f6',
                              borderRadius: '0.375rem',
                              fontSize: '0.625rem',
                              fontWeight: '500'
                            }}>
                              {photo.type.split('/')[1].toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFile(photo.id, 'photo')}
                          style={{
                            position: 'absolute',
                            top: '0.75rem',
                            right: '0.75rem',
                            background: 'rgba(239, 68, 68, 0.9)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '2rem',
                            height: '2rem',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease',
                            backdropFilter: 'blur(4px)'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 1)';
                            e.currentTarget.style.transform = 'scale(1.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.9)';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          <svg style={{ width: '0.875rem', height: '0.875rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {boatPhotos.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '3rem',
                  border: '2px dashed #d1d5db',
                  borderRadius: '1rem',
                  color: '#6b7280'
                }}>
                  <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>📸</span>
                  <p style={{ fontSize: '1rem', margin: 0 }}>No photos uploaded yet</p>
                  <p style={{ fontSize: '0.875rem', margin: '0.5rem 0 0 0' }}>
                    Upload photos to showcase your boat
                  </p>
                </div>
              )}
            </div>
          )}

          {activeSection === 'documents' && (
            <div>
              <h4 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '1.5rem'
              }}>
                Required Documents
              </h4>

              {/* Document Upload Sections */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Registration Papers */}
                <div style={{
                  padding: '1.5rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>📄</span>
                    <h5 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#374151',
                      margin: 0
                    }}>
                      Registration Papers
                    </h5>
                  </div>
                  
                  <button
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.multiple = true;
                      input.accept = '.pdf,.jpg,.jpeg,.png';
                      input.onchange = (e) => {
                        const files = (e.target as HTMLInputElement).files;
                        if (files) handleDocumentUpload(files, 'registration');
                      };
                      input.click();
                    }}
                    style={{
                      padding: '0.75rem 1rem',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      marginBottom: '1rem'
                    }}
                  >
                    Upload Registration
                  </button>

                  {documents.filter(d => d.category === 'registration').map(doc => (
                    <div key={doc.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      background: '#f9fafb',
                      borderRadius: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '500', margin: 0 }}>{doc.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>
                          {formatFileSize(doc.size)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFile(doc.id, 'document', 'registration')}
                        style={{
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.25rem',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                {/* Insurance Papers */}
                <div style={{
                  padding: '1.5rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                    <h5 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#374151',
                      margin: 0
                    }}>
                      Insurance Papers
                    </h5>
                  </div>
                  
                  <button
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.multiple = true;
                      input.accept = '.pdf,.jpg,.jpeg,.png';
                      input.onchange = (e) => {
                        const files = (e.target as HTMLInputElement).files;
                        if (files) handleDocumentUpload(files, 'insurance');
                      };
                      input.click();
                    }}
                    style={{
                      padding: '0.75rem 1rem',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      marginBottom: '1rem'
                    }}
                  >
                    Upload Insurance
                  </button>

                  {documents.filter(d => d.category === 'insurance').map(doc => (
                    <div key={doc.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      background: '#f9fafb',
                      borderRadius: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '500', margin: 0 }}>{doc.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>
                          {formatFileSize(doc.size)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFile(doc.id, 'document', 'insurance')}
                        style={{
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.25rem',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                {/* Boating License */}
                <div style={{
                  padding: '1.5rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🪪</span>
                    <h5 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#374151',
                      margin: 0
                    }}>
                      Boating License
                    </h5>
                  </div>
                  
                  <button
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.multiple = true;
                      input.accept = '.pdf,.jpg,.jpeg,.png';
                      input.onchange = (e) => {
                        const files = (e.target as HTMLInputElement).files;
                        if (files) handleDocumentUpload(files, 'license');
                      };
                      input.click();
                    }}
                    style={{
                      padding: '0.75rem 1rem',
                      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      marginBottom: '1rem'
                    }}
                  >
                    Upload License
                  </button>

                  {documents.filter(d => d.category === 'license').map(doc => (
                    <div key={doc.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem',
                      background: '#f9fafb',
                      borderRadius: '0.5rem',
                      marginBottom: '0.5rem'
                    }}>
                      <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '500', margin: 0 }}>{doc.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>
                          {formatFileSize(doc.size)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFile(doc.id, 'document', 'license')}
                        style={{
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.25rem',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '1.5rem 2rem',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '0.75rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};