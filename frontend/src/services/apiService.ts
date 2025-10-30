import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { toast } from 'react-toastify';
import { 
  AuthResponse, 
  LoginCredentials, 
  RegisterData, 
  UpdateUserDetails, 
  UpdatePassword,
  User,
  UsersResponse,
  UserStats,
  ApiResponse
} from '../types/auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          toast.error('Session expired. Please login again.');
        } else if (error.response?.status === 403) {
          toast.error('Access denied. Insufficient permissions.');
        } else if (error.response?.status >= 500) {
          toast.error('Server error. Please try again later.');
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.api.post('/auth/register', data);
    return response.data;
  }

  async getCurrentUser(): Promise<{ success: boolean; user: User }> {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  async updateUserDetails(data: UpdateUserDetails): Promise<{ success: boolean; user: User; message: string }> {
    const response = await this.api.put('/auth/updatedetails', data);
    return response.data;
  }

  async updatePassword(data: UpdatePassword): Promise<AuthResponse> {
    const response = await this.api.put('/auth/updatepassword', data);
    return response.data;
  }

  async logout(): Promise<{ success: boolean; message: string }> {
    const response = await this.api.post('/auth/logout');
    return response.data;
  }

  // Admin user management endpoints
  async getAllUsers(params?: {
    page?: number;
    limit?: number;
    sort?: string;
    role?: 'user' | 'admin';
    search?: string;
  }): Promise<UsersResponse> {
    const response = await this.api.get('/users', { params });
    return response.data;
  }

  async getUser(id: string): Promise<{ success: boolean; user: User }> {
    const response = await this.api.get(`/users/${id}`);
    return response.data;
  }

  async createUser(data: RegisterData): Promise<{ success: boolean; user: User; message: string }> {
    const response = await this.api.post('/users', data);
    return response.data;
  }

  async updateUser(id: string, data: Partial<User>): Promise<{ success: boolean; user: User; message: string }> {
    const response = await this.api.put(`/users/${id}`, data);
    return response.data;
  }

  async deleteUser(id: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.delete(`/users/${id}`);
    return response.data;
  }

  async getUserStats(): Promise<{ success: boolean; stats: UserStats }> {
    const response = await this.api.get('/users/stats');
    return response.data;
  }

  // Boat management endpoints
  async getUserBoats(): Promise<{ success: boolean; count: number; data: any[] }> {
    const response = await this.api.get('/boats');
    return response.data;
  }

  async getBoat(id: string): Promise<{ success: boolean; data: any }> {
    const response = await this.api.get(`/boats/${id}`);
    return response.data;
  }

  async createBoat(data: any): Promise<{ success: boolean; data: any; message: string }> {
    const response = await this.api.post('/boats', data);
    return response.data;
  }

  async updateBoat(id: string, data: any): Promise<{ success: boolean; data: any; message: string }> {
    const response = await this.api.put(`/boats/${id}`, data);
    return response.data;
  }

  async deleteBoat(id: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.delete(`/boats/${id}`);
    return response.data;
  }

  async uploadBoatPhotos(boatId: string, photos: FileList): Promise<{ success: boolean; data: any; message: string }> {
    const formData = new FormData();
    Array.from(photos).forEach((photo) => {
      formData.append('photos', photo);
    });

    try {
      const response = await this.api.post(`/boats/${boatId}/photos`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      console.error('Photo upload failed:', error.response?.data?.message || error.message);
      throw error;
    }
  }

  async uploadBoatDocuments(boatId: string, documents: FileList, category: string): Promise<{ success: boolean; data: any; message: string }> {
    const formData = new FormData();
    Array.from(documents).forEach(doc => {
      formData.append('documents', doc);
    });
    formData.append('category', category);

    const response = await this.api.post(`/boats/${boatId}/documents`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async deleteBoatPhoto(boatId: string, photoId: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.delete(`/boats/${boatId}/photos/${photoId}`);
    return response.data;
  }

  async deleteBoatDocument(boatId: string, documentId: string, category: string): Promise<{ success: boolean; message: string }> {
    const response = await this.api.delete(`/boats/${boatId}/documents/${documentId}`, {
      data: { category }
    });
    return response.data;
  }

  // Get file URL for uploaded files
  getFileUrl(filename: string, type: 'photos' | 'documents'): string {
    return `${API_BASE_URL}/uploads/boats/${type}/${filename}`;
  }

  // Get user's profile picture (first boat photo if available)
  async getUserProfilePicture(): Promise<{ success: boolean; profilePicture?: string }> {
    try {
      const response = await this.getUserBoats();
      if (response.success && response.data.length > 0) {
        const boat = response.data[0];
        if (boat.photos && boat.photos.length > 0) {
          const firstPhoto = boat.photos[0];
          const profilePicture = this.getFileUrl(firstPhoto.filename, 'photos');
          return { success: true, profilePicture };
        }
      }
      return { success: true };
    } catch (error) {
      console.error('Error getting profile picture:', error);
      return { success: false };
    }
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    const response = await this.api.get('/health');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;