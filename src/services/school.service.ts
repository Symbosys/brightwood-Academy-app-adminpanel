import api from "../api/api";

export interface School {
  id: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  address?: string;
  city: string;
  state: string;
  country: string;
  pincode?: string;
  logoUrl?: { public_id: string; secure_url: string };
  subscriptionStatus: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "EXPIRED";
  subscriptionPlan: "BASIC" | "STANDARD" | "PREMIUM" | "ENTERPRISE";
  isActive: boolean;
  _count?: {
    students: number;
    teachers: number;
    academicYears: number;
  };
  createdAt: string;
}

export interface SchoolsResponse {
  success: boolean;
  message: string;
  data: {
    schools: School[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}

export const getSchools = async (params?: {
  page?: number;
  limit?: number;
  search?: string;
  subscriptionPlan?: string;
  isActive?: boolean;
}) => {
  const { data } = await api.get<SchoolsResponse>("/school", { params });
  return data.data;
};

export const onboardSchool = async (schoolData: any) => {
  const { data } = await api.post("/school/onboard", schoolData);
  return data;
};

export const schoolService = {
  getSchools,
  onboardSchool,
};
