import { AdminRepository } from "./admin.repository.js";


const getAllBlogs = async () => {
  return await  AdminRepository.getAllBlogs();
};

export const AdminService = {
  getAllBlogs
}